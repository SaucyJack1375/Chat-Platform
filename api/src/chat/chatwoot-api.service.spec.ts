import { Test } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { ChatwootApiService } from './chatwoot-api.service';

describe('Chatwoot attachment downloads', () => {
  const originalFetch = global.fetch;
  const fetchMock = jest.fn<typeof fetch>();
  let service: ChatwootApiService;
  beforeEach(async () => {
    global.fetch = fetchMock;
    fetchMock.mockReset();
    const module = await Test.createTestingModule({
      providers: [
        ChatwootApiService,
        {
          provide: ConfigService,
          useValue: {
            getOrThrow: (key: string) =>
              key === 'CHATWOOT_URL'
                ? 'http://rails:3000'
                : 'http://localhost:3000',
          },
        },
      ],
    }).compile();
    service = module.get(ChatwootApiService);
  });
  afterEach(() => {
    global.fetch = originalFetch;
  });
  it('rejects a mismatched conversation instead of resolving another contact', async () => {
    jest.spyOn(service, 'request').mockResolvedValue({
      id: 2,
      meta: { sender: { id: 5 } },
    });
    await expect(service.conversation(1)).rejects.toThrow(
      'different conversation',
    );
  });
  it.each([
    'http://localhost:3000.evil.example/rails/active_storage/a',
    'http://localhost:3000@evil.example/rails/active_storage/a',
    'http://localhost:3000/api/v1/profile',
    'file:///etc/passwd',
  ])(
    'rejects untrusted or non-storage URLs before fetching: %s',
    async (url) => {
      await expect(service.download(url)).rejects.toThrow();
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );
  it('rechecks redirects and never sends an access token with attachment downloads', async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(null, {
        status: 302,
        headers: { location: 'http://169.254.169.254/metadata' },
      }),
    );
    await expect(
      service.download('http://localhost:3000/rails/active_storage/blob'),
    ).rejects.toThrow('outside');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://rails:3000/rails/active_storage/blob',
      expect.objectContaining({ redirect: 'manual' }),
    );
    expect(fetchMock.mock.calls[0][1]?.headers).toBeUndefined();
  });
  it('maps allowed local redirects back to the internal Chatwoot service', async () => {
    fetchMock
      .mockResolvedValueOnce(
        new Response(null, {
          status: 302,
          headers: {
            location:
              'http://localhost:3000/rails/active_storage/disk/test/file.pdf',
          },
        }),
      )
      .mockResolvedValueOnce(new Response('pdf-data'));
    await expect(
      service.download(
        'http://localhost:3000/rails/active_storage/blobs/test/file.pdf',
      ),
    ).resolves.toEqual(Buffer.from('pdf-data'));
    expect(fetchMock.mock.calls[1][0]).toBe(
      'http://rails:3000/rails/active_storage/disk/test/file.pdf',
    );
  });
  it('accepts 40 MiB exactly, but rejects a streamed byte over the limit without trusting Content-Length', async () => {
    const max = 40 * 1024 * 1024;
    fetchMock.mockResolvedValueOnce(new Response(new Uint8Array(max)));
    await expect(
      service.download('http://localhost:3000/rails/active_storage/blob'),
    ).resolves.toHaveLength(max);
    fetchMock.mockResolvedValueOnce(new Response(new Uint8Array(max + 1)));
    await expect(
      service.download('http://localhost:3000/rails/active_storage/blob'),
    ).rejects.toThrow('40 MiB');
  });
});
