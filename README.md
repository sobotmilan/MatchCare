# MatchCare
MatchCare predstavlja informacioni sistem namijenjen povezivanju roditelja i asistenata na brz, jednostavan i siguran način. Roditeljima je omogućen pronalazak pomoći u skladu sa potrebama njihove djece, dok je asistentima omogućeno predstavljanje sopstvenih kvalifikacija i efikasno pronalaženje zaposlenja.


## Pokretanje baze i backenda

Potrebni su Docker Desktop i JDK 21 ili noviji.

1. U korijenu projekta pokrenuti bazu: `docker compose up -d --wait`
2. Pokrenuti `BackendApplication` iz IntelliJ-a.

| Komanda | Šta radi |
|---|---|
| `docker compose stop` | zaustavlja bazu, podaci ostaju |
| `docker compose down -v` | briše bazu **i sve podatke** u njoj |

Pristup iz Workbencha: host `127.0.0.1`, port `3307`, korisnik `matchcare`, lozinka `matchcare`.
Svako ima svoju lokalnu bazu; podaci se ne dijele između računara.
