// app/projects/[id]/page.tsx
// Gestion d'erreur simplifiée avec Next.js App Router vs ancien ProjectDetail.tsx en React:
// - Pas besoin de useState/useEffect pour le chargement
// - Pas besoin de states loading/error séparés  
// - Gestion d'erreur directe avec res.ok
// - Code plus concis et lisible
interface Project { id: string; name: string; color: string; }
interface Props {
params: Promise<{ id: string }>;
}
export default async function ProjectPage({ params }: Props) {
const { id } = await params;
const res = await fetch(`http://localhost:3000/api/projects/${id}`, {
cache: 'no-store'
});
if (!res.ok) {
let errorMessage = 'Projet non trouvé';
if (res.status === 404) {
errorMessage = `Le projet avec l'ID "${id}" n'existe pas`;
} else if (res.status >= 500) {
errorMessage = 'Erreur serveur - veuillez réessayer plus tard';
} else if (res.status >= 400) {
errorMessage = 'Requête invalide';
}
return (
<div style={{ padding: '2rem', color: '#dc2626' }}>
<h2>Erreur</h2>
<p>{errorMessage}</p>
<p>Code d'erreur: {res.status}</p>
<a href="/dashboard">← Retour au Dashboard</a>
</div>
);
}
const project: Project = await res.json();
return (
<div style={{ padding: '2rem' }}>
<h1>
<span style={{
display: 'inline-block', width: 16, height: 16,
borderRadius: '50%', background: project.color, marginRight: 8
}} />
{project.name}
</h1>
<p>ID : {project.id}</p>
<a href="/dashboard">← Retour au Dashboard</a>
</div>
);
}