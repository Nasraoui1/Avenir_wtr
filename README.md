# AVENIR - Banque en Temps Réel

## Groupe
- NASRAOUI Mahmoud Aziz (5IWJ)


## Description
Projet pédagogique de Web en Temps Réel (WTR) utilisant WebSockets (Chat) et SSE (News/Notifications).

## Installation

### Prérequis
- Docker & Docker Compose

### Lancer le projet
1. Clonez le projet.
2. Lancez les services avec Docker Compose :
   ```bash
   docker-compose up --build
   ```
3. L'application est accessible sur :
   - Frontend : `http://localhost:3000`
   - Backend : `http://localhost:3001`

## Jeux de données (Fixtures)
Pour charger les données de test, exécutez la commande suivante (une fois les containers lancés) :
```bash
docker exec -it avenir-backend npm run seed
```

### Comptes de tests
| Rôle | Email | Mot de passe |
| :--- | :--- | :--- |
| **Client** | `client@avenir.fr` | `password123` |
| **Conseiller** | `advisor@avenir.fr` | `password123` |
| **Directeur** | `admin@avenir.fr` | `password123` |

## Technologies
- **Backend**: NestJS (TypeScript)
- **Frontend**: Next.js (TypeScript, Vanilla CSS)
- **Base de données**: PostgreSQL (Prisma)
- **Temps Réel**: Socket.io (WS), SSE
