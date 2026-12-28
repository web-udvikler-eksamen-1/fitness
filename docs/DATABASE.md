# Database

Vores Fitness-Bookingsystem benytter sig af PostgreSQL-database

## Kom i gang:

Du skal have postgreSQL og PgAdmin installeret

### 1. Opret en tom database

1. Åbn pgAdmin, og log ind på din server.
2. Højreklik på Databases → klik på Create → klik på Database.
3. Kald databasen “fitness”, og tryk “Save”.

### 2. Indlæs backup-filen

1. Højreklik på “fitness” → klik på PSQL tool.
2. Skriv kommandoen herunder med den fulde sti til filen på din computer, og tryk Enter

```text
\i '/sti/til/fitness/database/fitness-database.sql'
```

3. Højreklik på "fitness" → klik Refresh. Tabellerne ligger nu under Schemas → public → Tables.

### 3. Forbind backenden

Opret en .env inde i din backend mappe med dine egen user og kodeord:

```
PGHOST=localhost
PGPORT=5432
PGDATABASE=fitness
PGUSER=postgres
PGPASSWORD=dit_kodeord_her
```

## ER-diagram

![ER-diagram over databasen](ERdiagram.png)

## Relationer

### One-to-many

| Én                 | Mange      | Forklaring                              |
| ------------------ | ---------- | --------------------------------------- |
| `membership_types` | `members`  | Et medlemskab kan have mange medlemmer. |
| `class_types`      | `sessions` | En holdtype kan have mange hold.        |
| `instructors`      | `sessions` | En instruktør kan have mange hold.      |
| `rooms`            | `sessions` | En sal kan bruges til mange hold.       |
| `members`          | `bookings` | Et medlem kan have mange bookinger.     |
| `sessions`         | `bookings` | Et hold kan have mange bookinger.       |

### Many-to-many

| Tabel         | Tabel         | Mellemtabel                 | Forklaring                                                                                 |
| ------------- | ------------- | --------------------------- | ------------------------------------------------------------------------------------------ |
| `members`     | `sessions`    | `bookings`                  | Et medlem kan booke mange hold, og et hold kan have mange medlemmer.                       |
| `instructors` | `class_types` | `instructor_qualifications` | En instruktør kan undervise i mange holdtyper, og en holdtype kan have mange instruktører. |
