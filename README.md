# Cert2

Ett certifieringsprojekt byggt med Next.js och Node.js för javascript-grund på Distansakademin. 

## Beskrivning

Projektet består av en frontend byggd i Next.js och en backend byggd med Node.js och Express.

Applikationen hanterar företag och anställda där användaren kan:

- Visa företag & anställda
- Lägga till företag & anställda
- Uppdatera företag & anställda
- Ta bort företag & anställda

## Tekniker

### Frontend
- Next.js
- React
- JavaScript
- CSS Modules
- Zustand

### Backend
- Node.js
- Express
- Mongoose
- MongoDB

## Projektstruktur

```
cert2/
│
├── cert2-api/
└── cert2-app/
```

## Installation

Installera beroenden.

### Backend

```bash
cd cert2-api
npm install
npm run start
```

### Frontend

```bash
cd cert2-app
npm install
npm run dev
```

Frontend körs på:

```
http://localhost:3000
```

Backend körs på:

```
http://localhost:8844
```