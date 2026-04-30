import { cookies } from 'next/headers';
import LogoutButton from './LogoutButton';

export default async function RootLayout({
children,
}: {
children: React.ReactNode;
}) {
const cookieStore = await cookies();
const session = cookieStore.get('session');
const user = session ? JSON.parse(session.value) : null;

return (
<html lang="fr">
<body>
<header style={{
background: '#1B8C3E', color: 'white',
padding: '1rem 2rem', display: 'flex',
justifyContent: 'space-between', alignItems: 'center'
}}>
<h2 style={{ margin: 0, fontWeight: 700 }}>TaskFlow</h2>
<nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
{user && (
<>
<span style={{ color: 'white' }}>{user.name}</span>
<a href="/dashboard" style={{ color: 'white' }}>Dashboard</a>
<a href="/projects" style={{ color: 'white' }}>Projets</a>
<LogoutButton />
</>
)}
{!user && (
<a href="/login" style={{ color: 'white' }}>Login</a>
)}
</nav>
</header>
<main>{children}</main>
</body>
</html>
);
}