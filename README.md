# Car Brands API — 200 marques automobiles

**[API et catalogue SSR en ligne](https://car-brands-api-lina-a760.vercel.app)** · [JSON complet](https://car-brands-api-lina-a760.vercel.app/api/brands?limit=200) · [OpenAPI](https://car-brands-api-lina-a760.vercel.app/api/openapi.json)

Catalogue documentaire de **200 marques automobiles** actuelles et historiques, avec identifiant, nom, slug et pays d'origine historique. Il ne s'agit pas d'un classement des ventes ou de la valeur de marque ; aucune position officielle mondiale n'est inventée.

## Stack

NestJS · Express (ExpressAdapter) · TypeScript · Node.js · Vercel Functions · rendu HTML côté serveur. Aucun frontend JavaScript séparé, base de données ou secret nécessaire. Les données sont versionnées dans `src/brands.ts`.

## Fonctionnalités

- Recherche insensible aux accents, par nom, slug et pays.
- Pagination, tri A–Z, Z–A ou par pays et filtrage.
- Fiches individuelles et liste des pays.
- CSV complet et documentation OpenAPI.
- Catalogue HTML généré côté serveur, formulaire de filtrage et navigation sans JavaScript.
- CORS public en lecture seule, validation des paramètres, réponses 400/404 et tests.

## Routes

| Route | Usage |
|---|---|
| GET / | Catalogue SSR |
| GET /brands?q=toyota | Recherche SSR |
| GET /brands/toyota | Fiche SSR |
| GET /api/health | Statut et nombre de marques |
| GET /api/brands?limit=200 | JSON des 200 marques |
| GET /api/brands?q=skoda&country=Tchéquie&page=1&limit=20 | Recherche et pagination |
| GET /api/brands/toyota | Une marque par slug ou identifiant |
| GET /api/countries | Pays représentés |
| GET /api/brands.csv | Export CSV |
| GET /api/openapi.json | Spécification OpenAPI |

## Démarrage

```bash
npm ci
npm test
npm run build
npm start
```

## Sources et limites

Sélection éditoriale de noms de marques réelles, à l'aide des répertoires [AllCarIndex](https://www.allcarindex.com/brands), [Global Cars Brands](https://www.globalcarsbrands.com/all-car-brands-list-and-logos/) et du référentiel public [NHTSA vPIC](https://vpic.nhtsa.dot.gov/api/) pour le contexte des marques automobiles. Les fiches ne prétendent pas reproduire ces référentiels intégralement. Les origines sont indicatives et peuvent être complexes pour les marques reprises ou multinationales. Le catalogue comprend d'anciennes marques ; pas de données de ventes, logo ni statut d'activité prétendument certifié.

**[Portfolio de Lina Tireche](https://lina-tireche.tech)** · [Dépôt GitHub](https://github.com/lina-techno/carBrandsApi)
