# Fitness-hold – bookingsystem til fitnesshold

Eksamensprojekt på webudvikleruddannelsen, 1. semester.

## Gruppemedlemmer

| Navn                  | GitHub                                       |
| --------------------- | -------------------------------------------- |
| Nanna-Sarah Pedersen  | [@Nannasarah](https://github.com/Nannasarah) |
| Frida Cetti Jørgensen | [@fridacetti](https://github.com/fridacetti) |

## Kom i gang

`git clone https://github.com/jeres-bruger/fitness.git cd fitness`
Følg derefter opsætningen i denne rækkefølge:

1. [Database](docs/DATABASE.md)
2. [Backend](docs/BACKEND.md)
3. [Frontend](docs/FRONTEND.md)

## Screenshot af den kørende frontend

<table>
  <tr>
    <th>Forside</th>
    <th>Mine bookinger</th>
  </tr>
  <tr>
    <td valign="top"><img src="forside.png" alt="Screenshot af forside" width="400"></td>
    <td valign="top"><img src="mine-bookinger.png" alt="Screenshot af mine bookinger" width="400"></td>
  </tr>
</table>

## Formål

Fitness-hold er et bookingsystem til et fitnesscenter, hvor medlemmer kan få overblik over holdene og selv booke og melde fra. Projektet kører lokalt og har intet login.

### Typiske brugsscenarier

Find et hold: Et medlem ser holdene og filtrerer på holdtype.
Book et hold: Medlemmet trykker BOOK, og bookingen gemmes i databasen. Hver medlem har et maksimum for aktive bookinger.
Meld fra: Medlemmet bliver forhindret og aflyser sin booking.
Se instruktør: Medlemmet ser, hvem instruktørerne er, og hvad de har af kvalifikationer.
