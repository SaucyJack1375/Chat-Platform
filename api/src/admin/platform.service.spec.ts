import {
  BadGatewayException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { PlatformService } from './platform.service';

describe('PlatformService', () => {
  const fetchMock = jest.fn<typeof fetch>();
  const originalFetch = global.fetch;
  let service: PlatformService;
  let token: string | undefined;
  beforeEach(async () => {
    token = 'test-platform-token';
    global.fetch = fetchMock;
    fetchMock.mockReset();
    const module = await Test.createTestingModule({
      providers: [
        PlatformService,
        {
          provide: ConfigService,
          useValue: {
            get: () => token,
            getOrThrow: () => 'http://rails:3000',
          },
        },
      ],
    }).compile();
    service = module.get(PlatformService);
  });
  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('uses the internal API URL with a server-only token', async () => {
    fetchMock.mockResolvedValue(Response.json({ id: 7 }));
    await expect(
      service.request('/users', 'POST', { name: 'Admin' }),
    ).resolves.toEqual({ id: 7 });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://rails:3000/platform/api/v1/users',
      expect.objectContaining({
        method: 'POST',
        redirect: 'error',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }),
    );
  });
  it('fails explicitly when unconfigured, without contacting Chatwoot', async () => {
    token = undefined;
    await expect(service.request('/users')).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it('does not expose upstream error bodies', async () => {
    fetchMock.mockResolvedValue(
      new Response('private upstream content', { status: 401 }),
    );
    await expect(service.request('/users')).rejects.toThrow(
      'Chatwoot returned HTTP 401',
    );
  });
  it('maps connection failures and malformed JSON to gateway errors', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('fetch failed'));
    await expect(service.request('/users')).rejects.toBeInstanceOf(
      BadGatewayException,
    );
    fetchMock.mockResolvedValueOnce(new Response('not json'));
    await expect(service.request('/users')).rejects.toBeInstanceOf(
      BadGatewayException,
    );
  });
});
