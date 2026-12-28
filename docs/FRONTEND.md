# Frontend

Frontenden er bygget med react, Vite, React-router og Tailwind css

## Kom i gang:

Du skal have node installeret, version 20.19+ eller 22.12+
skriv dette i terminalen:
først:
```
cd frontend
```
derefter:
```
npm install
```
til sidst:
```
npm run dev
```

derefter kan du åbne frontenden i localhost på linket terminalen giver.

## Forbindelse til backend:

Frontenden henter data fra backenden på localhost:3000, det vil sige at backenden skal køre samtidig med frontenden. Hvis den ikke kører vil intet indhold blive vist.
åben endnu en terminal og skriv:
først:
```
cd backend
```
derefter:
```
npm run dev
```

## Komponenthieraki:

```text
main.jsx
└── BrowserRouter
    └── App
        ├── Nav
        └── Routes
            ├── Forside (/)
            │   ├── Hero
            │   ├── HoldPlanOversigt
            │   │   └── ClassTypeCard (én pr. holdtype + "Alle hold")
            │   ├── HoldDagsListe
            │   │   └── Hold (ét pr. hold)
            │   │       └── BookingBtn
            │   └── FejlBesked
            ├── MineBookinger (/mine-bookinger)
            │   ├── BookedHoldListe
            │   │   └── BookedHold (ét pr. booking)
            │   │       └── Knap
            │   └── Historik
            ├── MinProfil (/min-profil)
            │   ├── ProfilInfo
            │   │   └── FejlBesked
            │   ├── KontactInfo
            │   │   ├── FejlBesked
            │   │   ├── SuccesBesked
            │   │   └── Knap
            │   └── MeldDigUd
            │       ├── Knap
            │       ├── FejlBesked
            │       └── SuccesBesked
            ├── Instruktorer (/instruktorer)
            │   └── InstruktorListe
            │       └── InstruktorCard (ét pr. instruktør)
            └── Instruktor (/instruktorer/:id)
```

App gemmer det valgte medlem, memberId, og sender det videre som prop til Nav, Forside, MineBookinger og MinProfil.

## Wireframes

### Forside

<img src="wireframes/forsideWireframe.png" alt="Wireframe af forsiden" width="300">

### Mine bookinger

<img src="wireframes/minebookingerWireframe.png" alt="Wireframe af mine bookinger" width="300">

### Min profil

<img src="wireframes/profilWireframe.png" alt="Wireframe af min profil" width="300">

### Instruktører

<img src="wireframes/instruktorerWireframe.png" alt="Wireframe af instruktører" width="300">

### Instruktør

<img src="wireframes/InstruktorWireframe.png" alt="Wireframe af en instruktør" width="300">
