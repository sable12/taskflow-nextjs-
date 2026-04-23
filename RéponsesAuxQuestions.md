# TP Next.js S1 — Réponses aux questions

## Q1 — Différences de structure React (Vite) vs Next.js

| React (Vite) | Next.js |
|---|---|
| `src/main.tsx` (point d'entrée JS) | `app/layout.tsx` (layout racine) |
| `src/App.tsx` (routing manuel) | `app/page.tsx` (route `/` automatique) |
| `src/pages/` (convention libre) | `app/login/page.tsx` (routing = structure dossiers) |
| `react-router-dom` dans le code | Pas de librairie de routing |
| `vite.config.ts` | `next.config.ts` |
| `index.html` explicite | Pas de HTML manuel |

**Différence fondamentale** : En React/Vite, le routing est déclaré dans le code (`<Route path="...">`). En Next.js, **la structure des dossiers EST le routing** — créer `app/login/page.tsx` suffit à créer la route `/login`.

---

## Q2 — Nombre de fichiers pour une route

**Next.js** : 1 seul fichier (`app/login/page.tsx`). La route est automatiquement disponible.

**React Router** : 3 étapes nécessaires :
1. Créer le composant (`LoginPage.tsx`)
2. Ajouter `<Route path="/login" element={<LoginPage />}>` dans `App.tsx`
3. Importer le composant dans `App.tsx`

→ Next.js est bien plus simple pour créer de nouvelles routes.

---

## Q3 — Récupération de l'id dans la route dynamique

**React (CSR)** :
```tsx
import { useParams } from 'react-router-dom';
const { id } = useParams(); // hook côté client, s'exécute dans le navigateur
```

**Next.js (SSR)** :
```tsx
export default async function ProjectPage({ params }: Props) {
  const { id } = await params; // prop passée par le serveur
}
```

**Différence fondamentale** : `useParams()` est un hook qui s'exécute dans le **navigateur** (côté client). En Next.js, `params` est une prop injectée côté **serveur** avant que le HTML soit envoyé au client. Le composant est une fonction `async`, ce qui est impossible en React classique.

---

## Q5 — Nombre de lignes pour charger les projets

**React SPA** — environ 10–12 lignes :
```tsx
const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch('http://localhost:4000/projects')
    .then(res => res.json())
    .then(data => {
      setProjects(data);
      setLoading(false);
    });
}, []);

if (loading) return <p>Chargement...</p>;
```

**Next.js Server Component** — 2 lignes :
```tsx
const res = await fetch('http://localhost:4000/projects', { cache: 'no-store' });
const projects = await res.json();
```

→ Pas de `useState`, pas de `useEffect`, pas d'état de loading, pas de `.then()`.

---

## Q6 — Requête GET /projects visible dans F12 > Network ?

**Non**, la requête `GET /projects` n'apparaît pas dans l'onglet Network du navigateur.

**Pourquoi ?** Le `fetch` s'exécute sur le **serveur Next.js**, pas dans le navigateur. Le serveur fait la requête vers json-server, récupère les données, génère le HTML complet avec les projets déjà intégrés, puis envoie ce HTML au client. Le navigateur ne voit jamais l'appel réseau vers `:4000`.

---

## Q7 — Pourquoi `'use client'` sur Login et pas sur Dashboard ?

**Dashboard** = affichage pur de données. Aucune interactivité, pas de state, pas d'événements. → **Server Component** (par défaut).

**Login** nécessite :
- `useState` (email, password, error, loading) — les hooks n'existent que côté client
- `onChange`, `onSubmit` — les événements du DOM n'existent que dans le navigateur
- `useRouter` pour la navigation programmatique

→ Tout ce qui nécessite le DOM ou les hooks React requiert `'use client'`.

---

## Q8 — Équivalent de `useNavigate()` en Next.js

**React Router** : `useNavigate()` de `react-router-dom`
```tsx
const navigate = useNavigate();
navigate('/dashboard');
```

**Next.js** : `useRouter()` de `next/navigation`
```tsx
const router = useRouter();
router.push('/dashboard');
```

---

## Q9 — View Source sur React SPA (localhost:5173/dashboard)

On voit uniquement :
```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

**Les noms des projets ne sont pas présents** dans le HTML source. Le contenu est généré par JavaScript après le chargement dans le navigateur (CSR — Client-Side Rendering). Un moteur de recherche qui lit le HTML brut ne voit aucun contenu.

---

## Q10 — View Source sur Next.js (localhost:3000/dashboard)

On voit le **HTML complet** avec les noms des projets déjà inclus :
```html
<ul>
  <li><a href="/projects/1">Mon Projet Alpha</a></li>
  <li><a href="/projects/2">TaskFlow Backend</a></li>
  ...
</ul>
```

**C'est le SSR (Server-Side Rendering)** : le serveur génère le HTML final avant de l'envoyer. Google peut indexer le contenu, et l'utilisateur voit la page immédiatement sans attendre l'exécution de JavaScript.

---

## Q11 — Header persistant sans re-montage en React Router

En React Router, on plaçait le Header dans un composant **Layout** englobant, qui restait monté grâce à `<Outlet>` :

```tsx
// Layout.tsx
function Layout() {
  return (
    <>
      <Header />
      <Outlet /> {/* le contenu change ici */}
    </>
  );
}

// App.tsx
<Route element={<Layout />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/login" element={<Login />} />
</Route>
```

En Next.js, `app/layout.tsx` joue ce rôle **nativement** — pas besoin de configuration manuelle.

---

## Q12 — Layout spécifique au Dashboard (avec Sidebar)

Il faut créer le fichier `app/dashboard/layout.tsx` :

```tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex' }}>
      <aside>Sidebar</aside>
      <main>{children}</main>
    </div>
  );
}
```

Ce layout s'appliquera uniquement aux routes sous `/dashboard`, sans modifier le layout racine.

---

## Q13 — Le Server Component peut-il utiliser `onClick` ?

**Non.** Un Server Component s'exécute sur le serveur, avant d'être envoyé au navigateur. Les événements comme `onClick` nécessitent le DOM et JavaScript côté client — ils n'existent tout simplement pas dans l'environnement serveur.

Utiliser `onClick` dans un Server Component provoque une **erreur de compilation Next.js**.

---

## Q14 — Bouton « + Nouveau projet » : faut-il tout passer en Client Component ?

**Non**, il ne faut pas transformer toute la page. La bonne pratique est de créer un **petit composant Client** isolé pour le bouton uniquement :

```tsx
// app/dashboard/NewProjectButton.tsx
'use client';
export default function NewProjectButton() {
  return <button onClick={() => { /* logique */ }}>+ Nouveau projet</button>;
}
```

```tsx
// app/dashboard/page.tsx (reste Server Component)
import NewProjectButton from './NewProjectButton';

export default async function DashboardPage() {
  const projects = await fetchProjects();
  return (
    <div>
      <NewProjectButton /> {/* seule cette partie est client */}
      {/* le reste est rendu côté serveur */}
    </div>
  );
}
```

→ On garde le maximum en Server Component et on isole l'interactivité au minimum.

---

## Q15 — Avantage de sécurité : le navigateur ne voit jamais `:4000`

Le `fetch` vers `http://localhost:4000` s'exécute sur le serveur Next.js. Le navigateur ne connaît que `localhost:3000`.

**Avantages de sécurité** :
1. **L'URL de l'API interne n'est pas exposée** au client — un utilisateur malveillant ne peut pas interroger directement json-server.
2. **Les credentials éventuels** (clés API, tokens d'authentification dans les headers de fetch) ne sont jamais visibles dans le code côté client.
3. **Le port 4000 peut rester fermé** au réseau externe — seul le serveur Next.js (en interne) y a accès.
4. En production, cela permet de placer l'API derrière un **pare-feu interne** inaccessible depuis Internet.