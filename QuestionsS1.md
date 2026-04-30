# Questions Directes - Séance 1 Next.js

## Q1 : Différences de structure React (Vite) vs Next.js

| React (Vite) | Next.js |
|---|---|
| `src/main.tsx` (point d'entrée JS) | `app/layout.tsx` (layout racine) |
| `src/App.tsx` (routing manuel) | `app/page.tsx` (route `/` automatique) |
| `src/pages/` (convention libre) | `app/login/page.tsx` (routing = structure dossiers) |
| `react-router-dom` dans le code | Pas de librairie de routing |
| `vite.config.ts` | `next.config.ts` |
| `index.html` explicite | Pas de HTML manuel |

**Réponse attendue** : En React/Vite, le routing est déclaré dans le code. En Next.js, la **structure des dossiers EST le routing**.

---

## Q2 : Nombre de fichiers pour créer une route

**Réponse attendue** : **1 seul fichier** (`app/login/page.tsx`). La route est automatiquement disponible. En React Router, il faut 3 étapes (composant + Route + import).

---

## Q3 : Récupération de l'id dans la route dynamique

**React (CSR)** :
```tsx
import { useParams } from 'react-router-dom';
const { id } = useParams(); // hook côté client
```

**Next.js (SSR)** :
```tsx
export default async function ProjectPage({ params }: Props) {
  const { id } = await params; // prop passée par le serveur
}
```

**Réponse attendue** : `useParams()` s'exécute dans le **navigateur** (CSR). En Next.js, `params` est une prop injectée côté **serveur** avant l'envoi du HTML. Le composant est `async`.

---

## Q5 : Nombre de lignes pour charger les projets

**React SPA** : ~10-12 lignes (useState + useEffect + loading + setProjects)

**Next.js Server Component** : 2 lignes
```tsx
const res = await fetch('http://localhost:4000/projects', { cache: 'no-store' });
const projects = await res.json();
```

**Réponse attendue** : Pas de `useState`, pas de `useEffect`, pas de loading, pas de `.then()`.

---

## Q6 : Requête GET /projects visible dans F12 > Network ?

**Réponse attendue** : **Non**. Le `fetch` s'exécute sur le **serveur Next.js**, pas dans le navigateur. Le serveur génère le HTML complet avec les données, puis l'envoie au client.

---

## Q7 : Pourquoi `'use client'` sur Login et pas sur Dashboard ?

**Réponse attendue** :
- **Dashboard** = affichage pur → Server Component
- **Login** = `useState`, `onChange`, `onSubmit` → **Client Component obligatoire**

---

## Q8 : Équivalent de `useNavigate()` en Next.js

**React Router** : `useNavigate()` de `react-router-dom`

**Next.js** : `useRouter()` de `next/navigation`
```tsx
const router = useRouter();
router.push('/dashboard');
```

---

## Q9 : View Source sur React SPA (localhost:5173/dashboard)

**Réponse attendue** : On voit uniquement `<div id="root"></div>` + un `<script>`. **Les noms des projets ne sont pas présents** (CSR — Client-Side Rendering).

---

## Q10 : View Source sur Next.js (localhost:3000/dashboard)

**Réponse attendue** : On voit le **HTML complet** avec les noms des projets déjà inclus. C'est le **SSR** (Server-Side Rendering) — Google peut indexer le contenu.

---

## Q11 : Header persistant sans re-montage en React Router

**Réponse attendue** : On plaçait le Header dans un composant **Layout** englobant avec `<Outlet>`. En Next.js, `app/layout.tsx` joue ce rôle nativement.

---

## Q12 : Layout spécifique au Dashboard (avec Sidebar)

**Réponse attendue** : Créer `app/dashboard/layout.tsx`. Ce layout s'applique uniquement aux routes sous `/dashboard`.

---

## Q13 : Le Server Component peut-il utiliser `onClick` ?

**Réponse attendue** : **Non**. Les événements DOM n'existent que côté client. Utiliser `onClick` dans un Server Component provoque une **erreur de compilation**.

---

## Q14 : Bouton « + Nouveau projet » : faut-il transformer toute la page en Client Component ?

**Réponse attendue** : **Non**, créer un **petit composant Client** isolé pour le bouton uniquement. Le reste reste Server Component.

---

## Q15 : Avantage de sécurité : le navigateur ne voit jamais `:4000`

**Réponse attendue** :
1. L'URL de l'API interne n'est pas exposée
2. Les credentials ne sont jamais visibles dans le code client
3. Le port 4000 peut rester fermé au réseau externe
4. L'API peut être derrière un pare-feu interne
