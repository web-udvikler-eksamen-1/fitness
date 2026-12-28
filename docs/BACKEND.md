# Backend

Backenden er bygget i Javascript

 

### Kom i gang:

Klon projektet fra GitHub ned i VS Code

Skriv følgende i terminalen
`cd backend`
`npm install`
`npm run dev`

 

## Arkitektur

 
Backenden er et REST API, som frontenden kalder, og som henter og gemmer data i en lokal SQL-database.

 
Et request går gennem lagene: **route → controller → service → repository → database**

- **Route:** kobler method og URL til en funktion
- **Controller:** læser request og sender svar og statuskode
- **Service:** forretningsregler, fx om man må booke
- **Repository:** SQL-forespørgsler
- **DTO:** Zod-schemaer, der validerer de data, der sendes med i requesten

 

## Mappestruktur

 

```
backend/
├── app.js                 starter serveren
├── routes/                endpoints
│   └── <ressource>.route.js
├── controllers/           request og response
│   └── <ressource>.controller.js
├── services/              forretningsregler
│   └── <ressource>.service.js
├── repositories/          SQL-forespørgsler
│   └── <ressource>.repository.js
├── dtos/                  validering af request-data (Zod)
├── database/
│   └── db.js              forbindelsen til databasen
├── errorhandling/
│   ├── errorhandler.js
│   └── HTTPError.js
├── .env.example           skabelon til .env
└── package.json           pakker og scripts

<ressource> = bookings, classTypes, instructors, members, sessions
```

 

## Navngivning

 

- Filer i lagene: `<ressource>.<lag>.js`, fx `bookings.route.js`, `bookings.controller.js`, `bookings.service.js` og `bookings.repository.js`
- Ressourcerne `bookings`, `classTypes`, `instructors`, `members` og `sessions` har én fil i hvert lag
- Funktioner og variabler: camelCase (`byClassType`)
- Tabeller og kolonner: snake_case (`class_types`, `booked_at`)
- Routes: flertal (`/bookings`, `/class_types`)

 

## Ressourcer

 
| Ressource | Beskrivelse |
|---|---|
| members | Medlemmer, der kan booke |
| sessions | Et hold på et bestemt tidspunkt |
| class_types | Typen af hold |
| instructors | Instruktører |
| rooms | Lokaler |
| bookings | Kobler et medlem til en session med tidspunkt og status |

 

## Pseudokode for særlige service-funktioner

 

### Opret en booking

 
Et medlem har en grænse for, hvor mange aktive bookinger man må have.

 

```
create(member_id, session_id):
    hent medlemmet via memberService
    hvis aktive bookinger >= medlemmets maksimum:
        fejl 409 "Du har nået dit maksimale antal bookinger"
    opret booking med status "booked" og returner den
```

 

### Aflys booking

 

```
cancel(id):
    aflys bookingen via repository
    hvis ingen booking blev fundet: fejl 404 "Booking findes ikke"
    returner bookingen
```

 

## API-oversigt

 
Base-URL: `http://localhost:3000`

 
| Method | Route | Beskrivelse |
|---|---|---|
| GET | /bookings | Alle bookinger |
| GET | /bookings/:id | Én booking |
| POST | /bookings | Opret en booking |
| PATCH | /bookings/:id/cancel | Aflys en booking |
| GET | /class_types | Alle holdtyper |
| GET | /instructors | Alle instruktører |
| GET | /instructors/:id | Én instruktør med kvalifikationer |
| GET | /members | Alle medlemmer |
| GET | /members/:id | Ét medlem |
| GET | /members/:id/bookings | Alle bookinger for ét medlem |
| PUT | /members/:id | Ret email og telefon |
| DELETE | /members/:id | Slet et medlem |
| GET | /sessions | Alle sessions |
| GET | /sessions?classTypeId=1 | Sessions filtreret på holdtype |
| GET | /sessions/:id | Én session |
| GET | /sessions/:id/bookings | Hvem der har booket en session |
