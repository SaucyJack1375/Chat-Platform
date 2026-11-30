import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getUsers, setChatEnabled, type Client } from '../api/admin'

export function UsersPage() {
  const client = useQueryClient()
  const [confirmOff, setConfirmOff] = useState<Client | null>(null)
  const users = useQuery({ queryKey: ['users'], queryFn: ({ signal }) => getUsers(signal), retry: false })
  const toggle = useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) => setChatEnabled(id, enabled),
    onSuccess: async () => {
      setConfirmOff(null)
      await client.invalidateQueries({ queryKey: ['users'] })
    },
  })
  function change(user: Client) {
    toggle.reset()
    if (user.chatEnabled) setConfirmOff(user)
    else toggle.mutate({ id: user.id, enabled: true })
  }
  return (
    <main className="card users-page">
      <p className="eyebrow">CLIENT ACCESS</p><h1>Manage chat access</h1>
      <p className="muted">Allow selected clients to contact your team. Clients refresh their access when they return to the portal.</p>
      {users.isPending && <p role="status">Loading clients...</p>}
      {users.error && <div role="alert" className="error">{users.error.message} <button onClick={() => { void users.refetch() }}>Retry</button></div>}
      {toggle.error && <p role="alert" className="error">{toggle.error.message}</p>}
      {confirmOff && <section className="confirmation" aria-label="Confirm disabling chat">
        <p>Turn off chat for <strong>{confirmOff.name}</strong>? Their widget will disappear when their profile refreshes.</p>
        <button disabled={toggle.isPending} onClick={() => toggle.mutate({ id: confirmOff.id, enabled: false })}>Confirm turn off</button>
        <button className="secondary" disabled={toggle.isPending} onClick={() => setConfirmOff(null)}>Cancel</button>
      </section>}
      {users.data && <div className="table-scroll"><table>
        <thead><tr><th>Name</th><th>Email</th><th>Chat access</th></tr></thead>
        <tbody>{users.data.map((user) => <tr key={user.id}>
          <td>{user.name}</td><td>{user.email}</td>
          <td><button role="switch" aria-label={`Chat for ${user.name}`} aria-checked={user.chatEnabled}
            className={user.chatEnabled ? 'enabled' : 'secondary'} disabled={toggle.isPending || !!confirmOff}
            onClick={() => change(user)}>{user.chatEnabled ? 'On' : 'Off'}</button></td>
        </tr>)}</tbody>
      </table>{users.data.length === 0 && <p>No clients yet.</p>}</div>}
    </main>
  )
}
