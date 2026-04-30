# Questions Directes - Séance 2 Next.js

## Q1 : Différences React SPA vs Next.js (Server Actions et revalidatePath)

**Réponse attendue** : 

En React SPA, après un POST, il fallait faire `setProjects([...projects, newProject])` pour mettre à jour l'état localement.

En Next.js, on utilise `revalidatePath('/dashboard')` qui **régenère la page côté serveur** automatiquement. Pas de state update côté client.

---

## Q3 : Pourquoi le bouton supprimer est un `<form>` et pas un `onClick` ?

**Réponse attendue** : 

Le Dashboard est un **Server Component**. Pas d'événements JavaScript possibles ! 

Le formulaire est la **façon native** d'envoyer des données au serveur sans JavaScript. C'est du HTTP pur.

---

## Q4 : Testez http://localhost:3000/api/projects dans le navigateur. Que voyez-vous ?

**Réponse attendue** : 

Le JSON du tableau des projets : `[{"id": "...", "name": "...", "color": "..."}, ...]`

---

## Q5 : Quelle est la différence entre une API Route et une Server Action ?

**Réponse attendue** :

| API Route | Server Action |
|---|---|
| Endpoints REST tradionnels (`/api/...`) | Intégrées dans les composants React |
| Appelables depuis n'importe où (client, externe) | Appelées depuis le client via formulaires/props |
| Nécessitent des requêtes HTTP explicites | Exécutées côté serveur, intégrées au formulaire |
| Plus flexibles pour les intégrations externes | Idéales pour les formulaires et mutations simples |

---

## Q6 : Comparez ce Login avec celui de React SPA. Combien de `useState` en moins ?

**Réponse attendue** : 

**React SPA** : 4 `useState` (email, password, error, loading)

**Next.js avec Server Actions** : **0 `useState`**

Le formulaire utilise `useActionState` qui gère tout. Bien plus simple !

---

## Q7 : Après le login, ouvrez F12 > Application > Cookies. Voyez-vous le cookie 'session' ? Pouvez-vous le lire avec `document.cookie` dans la console ?

**Réponse attendue** : 

Le cookie **apparaît** dans Application > Cookies, mais `document.cookie` **le cache** car le cookie est `httpOnly: true`.

C'est la **protection XSS ultime** — aucun script ne peut le voler.

---

## Q8 : En React SPA, ProtectedRoute affichait brièvement le Dashboard avant de rediriger. Ici, que se passe-t-il ?

**Réponse attendue** : 

La page **ne se charge MÊME PAS**. Le middleware **intercepte AVANT** que le serveur génère le HTML.

**Zéro flash, zéro fuite de contenu.**

---

## Q9 : Le `middleware.ts` est à la racine, pas dans `app/`. Pourquoi ?

**Réponse attendue** : 

Parce que le middleware s'exécute **avant** le routing de Next.js. Il doit être au niveau de la configuration du serveur, pas dans la structure de l'app.

---

## Q10 : Le layout est un Server Component. Il lit le cookie DIRECTEMENT avec `cookies()`. En React SPA, comment faisait-on ?

**Réponse attendue** : 

En React SPA, on utilisait `useAuth()` hook + Context + `useReducer` + state.

En Next.js, c'est **direct** : `await cookies()` côté serveur.

---

## Q11 : Server Actions vs API Routes — lequel utiliseriez-vous pour un formulaire de création de projet ? Pour une app mobile qui consomme la même API ?

**Réponse attendue** :

- **Formulaire de création** : **Server Action** (plus simple, intégrée au formulaire)
- **App mobile** : **API Route** (REST traditionnelle, accessible de partout)

→ Les deux peuvent coexister.

---

## Q12 : En React SPA, l'auth était Context + useReducer + JWT mémoire + ProtectedRoute. En Next.js c'est cookies + middleware. Quel avantage de sécurité ?

**Réponse attendue** :

1. **Cookies httpOnly** : invisible par JavaScript, protection XSS
2. **Middleware** : redirection serveur AVANT génération HTML, zéro flash
3. **JWT en mémoire** : volatil, perdu au refresh (mauvais)
4. **Cookies persistants** : survivent aux refresh (bon)

---

## Q13 : Si vous arrêtez json-server, les API Routes fonctionnent-elles toujours ?

**Réponse attendue** : 

**Non, elles ne fonctionnent plus.**

Les API Routes appellent `http://localhost:4000/projects` (json-server). Sans le serveur json, les appels échouent.

**Note** : Au moment du TP, json-server était encore utilisé. Plus tard, on utiliserait une vraie BD.

---

## Q14 : Le cookie est HttpOnly. Un script XSS injecté dans la page peut-il le voler ?

**Réponse attendue** : 

**Non.** `document.cookie` ne voit pas les cookies `httpOnly: true`.

C'est la **sécurité ultime contre les attaques XSS.**
