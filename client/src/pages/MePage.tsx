import { useAuth } from '../auth/auth-context'

export function MePage() {
  const { user } = useAuth()
  if (!user) return null
  return (
    <>
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h1>Hello, {user.name}</h1>
      <p className="muted">Manage your account and keep your support conversations in one place.</p>
      <div className="panels">
        <section className="card">
          <h2>Profile</h2>
          <dl>
            <dt>Name</dt><dd>{user.name}</dd>
            <dt>Email</dt><dd>{user.email}</dd>
            <dt>Role</dt><dd>{user.role}</dd>
          </dl>
        </section>
        <section className="card">
          <span className={`badge ${user.chatEnabled ? 'enabled' : ''}`}>
            {user.chatEnabled ? 'Chat enabled' : 'Chat disabled'}
          </span>
          <h2>Your support channel</h2>
          <p>{user.chatEnabled
            ? 'Use the chat button in the bottom corner to start or continue a conversation.'
            : 'Live chat is not enabled for your account. Contact your administrator if you need access.'}</p>
        </section>
      </div>
    </>
  )
}
