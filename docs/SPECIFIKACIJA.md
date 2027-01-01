# Borrow: funkcionalna specifikacija

| | |
|---|---|
| **Člani** | ‹Ime Priimek›, ‹Ime Priimek› |
| **Repozitorij** | https://github.com/Zignov/Borrow_A |
| **Platforma in orodja** | iOS, React Native + Expo (TypeScript), Supabase |
| **Različica dokumenta** | 0.2, 2. 1. 2027 |

---

## 1. Uvod

### 1.1 Namen

Veliko orodja večino leta leži v garaži, drugi pa enako orodje kupijo za eno samo uporabo. Borrow lastnikom omogoča, da orodje oddajo za ceno na dan, izposojevalcem pa, da ga najdejo in rezervirajo za izbrane dni. Z elektronskim poslovanjem se povezuje prek spletne rezervacije: ponudba, povpraševanje in potrditev najema v celoti potekajo v aplikaciji.

### 1.2 Uporabniki

| Vloga | Opis |
|---|---|
| Lastnik | Ima orodje in ga želi oddati. Za vsako povpraševanje sam odloči, ali ga potrdi. |
| Izposojevalec | Orodje potrebuje za nekaj dni in ga ne želi kupiti. |

Isti račun je lahko hkrati lastnik in izposojevalec.

### 1.3 Obseg

**Aplikacija omogoča:**

- registracijo, prijavo in odjavo ter profil z uporabniškim imenom in telefonsko številko,
- pregled orodja s ceno, krajem, opisom in fotografijo,
- zemljevid orodja, ki ima vpisano lokacijo prevzema,
- dodajanje, urejanje in brisanje svojega orodja,
- pošiljanje povpraševanja za izbrane dni s prikazom zasedenih dni in skupne cene,
- potrditev povpraševanja z navodili za prevzem ali zavrnitev,
- pregled svojih najemov in preklic povpraševanja, na katero lastnik še ni odgovoril,
- klic druge strani, ko je najem potrjen.

**Izven obsega** (v tej različici aplikacija tega ne dela):

- plačevanje, varščina in provizija,
- sporočila med uporabniki,
- iskanje po razdalji in uporaba lokacije telefona,
- ocene uporabnikov in prijava škode.

### 1.4 Slovar pojmov

| Pojem | Pomen v tej aplikaciji |
|---|---|
| Povpraševanje | Rezervacija za izbrane dni, na katero lastnik še ni odgovoril (stanje `requested`). |
| Najem | Rezervacija, kot jo v zavihku Moji najemi vidi izposojevalec, ne glede na stanje. |
| Zaseden dan | Dan, ki je del že potrjenega najema istega orodja. Šteje tudi dan vračila. |
| Navodila za prevzem | Besedilo, kje in kdaj izposojevalec prevzame orodje. Lastnik ga napiše ob potrditvi. |

---

## 2. Funkcionalne zahteve

Prioritete so po metodi MoSCoW. Zgodbe Must morajo delovati na zagovoru.

### US-01: Registracija in prijava

**Kot** uporabnik **želim** svoj račun, **da** so moje orodje in moji najemi vezani name.

**Prioriteta:** Must

```gherkin
Scenario: Uspešna prijava
  Given imam račun in sem na zaslonu za prijavo
  When vpišem pravilen e-naslov in geslo ter tapnem »Prijava«
  Then se odpre zavihek »Raziskuj« s seznamom orodja

Scenario: Napačno geslo
  Given imam račun in sem na zaslonu za prijavo
  When vpišem napačno geslo in tapnem »Prijava«
  Then ostanem na zaslonu za prijavo in se izpiše »Ni uspelo. Preveri e-naslov in geslo.«

Scenario: Ponoven zagon
  Given sem prijavljen
  When aplikacijo zaprem in znova odprem
  Then sem še vedno prijavljen
```

### US-02: Uporabniško ime in profil

**Kot** uporabnik **želim** izbrati svoje uporabniško ime in vpisati telefon, **da** druga stran ve, s kom se dogovarja, mojega e-naslova pa ne vidi.

**Prioriteta:** Must

```gherkin
Scenario: Nov račun
  Given sem na zaslonu »Nov račun«
  When vpišem e-naslov, geslo, prosto uporabniško ime in telefon ter tapnem »Ustvari račun«
  Then se odpre zavihek »Raziskuj«, drugi pa ob mojem orodju vidijo moje uporabniško ime

Scenario: Zasedeno uporabniško ime
  Given uporabniško ime »ana_k« že obstaja
  When v profilu vpišem »Ana_K« in tapnem »Shrani«
  Then se izpiše »To uporabniško ime je zasedeno.« in ime se ne spremeni

Scenario: Neveljavno uporabniško ime
  Given sem na zaslonu »Nov račun«
  When vpišem uporabniško ime »a b«
  Then se ob tapu na »Ustvari račun« izpiše »Uporabniško ime ima od 3 do 20 znakov, brez presledkov.« in račun se ne ustvari
```

### US-03: Pregled orodja

**Kot** izposojevalec **želim** videti orodje, ki je na voljo, **da** izberem pravo.

**Prioriteta:** Must

```gherkin
Scenario: Prikaz seznama
  Given sem prijavljen in imam povezavo
  When odprem zavihek »Raziskuj«
  Then vidim seznam orodja z imenom, krajem, ceno na dan in fotografijo, če jo orodje ima

Scenario: Ni povezave
  Given telefon nima povezave
  When seznam povlečem navzdol
  Then se izpiše »Ni povezave. Povleci navzdol za nov poskus.«
```

### US-04: Dodajanje orodja

**Kot** lastnik **želim** dodati svoje orodje, **da** ga drugi lahko rezervirajo.

**Prioriteta:** Must

```gherkin
Scenario: Uspešno dodano orodje
  Given sem na zaslonu »Novo orodje«
  When izpolnim ime, opis, kraj in ceno ter tapnem »Shrani«
  Then se orodje pokaže v zavihku »Moje orodje«

Scenario: Manjkajoč podatek
  Given sem na zaslonu »Novo orodje« in cena je prazna
  When tapnem »Shrani«
  Then se izpiše »Izpolni vsa polja.« in orodje se ne shrani
```

### US-05: Urejanje orodja

**Kot** lastnik **želim** popraviti podatke o orodju, **da** mi ga zaradi napake ni treba brisati.

**Prioriteta:** Should

```gherkin
Scenario: Sprememba cene
  Given sem na strani svojega orodja s ceno 5 € na dan
  When tapnem »Uredi«, ceno spremenim v 7 in tapnem »Shrani«
  Then stran orodja pokaže 7 € na dan

Scenario: Tuje orodje
  Given sem na strani orodja drugega lastnika
  When pregledam zaslon
  Then gumbov »Uredi« in »Izbriši« ni
```

### US-06: Brisanje orodja

**Kot** lastnik **želim** izbrisati orodje, **da** ga ne ponujam več.

**Prioriteta:** Should

```gherkin
Scenario: Potrjeno brisanje
  Given sem na strani svojega orodja
  When tapnem »Izbriši« in brisanje potrdim
  Then orodja, njegove fotografije in njegovih rezervacij ni več

Scenario: Preklicano brisanje
  Given sem na strani svojega orodja
  When tapnem »Izbriši« in nato »Prekliči«
  Then orodje ostane
```

### US-07: Pošiljanje povpraševanja

**Kot** izposojevalec **želim** lastniku poslati povpraševanje za izbrane dni, **da** si orodje rezerviram.

**Prioriteta:** Must

```gherkin
Scenario: Uspešno povpraševanje
  Given sem na strani tujega orodja s ceno 5 € na dan
  When tapnem »Rezerviraj«, izberem 6. do 8. januar in povpraševanje pošljem
  Then pred pošiljanjem vidim »Skupaj: 15 €« in v »Moji najemi« stanje »Čaka na odgovor«

Scenario: Zasedeni dnevi
  Given je orodje od 6. do 8. januarja že potrjeno drugemu
  When izberem 8. do 9. januar
  Then se izpiše »Orodje je za te dni že oddano.« in gumba »Pošlji povpraševanje« ni mogoče tapniti
```

### US-08: Odgovor na povpraševanje

**Kot** lastnik **želim** povpraševanje potrditi ali zavrniti, **da** sam odločam, komu oddam orodje.

**Prioriteta:** Must

```gherkin
Scenario: Potrditev z navodili
  Given imam povpraševanje v stanju »Čaka na odgovor«
  When tapnem »Potrdi« in vpišem »Pri šoli ob 9h«
  Then se stanje spremeni v »Potrjeno« in izposojevalec vidi navodila

Scenario: Dvojna rezervacija
  Given sem orodje od 6. do 8. januarja že potrdil
  When potrdim drugo povpraševanje za 7. do 9. januar
  Then se izpiše »Orodje je za te dni že oddano.« in povpraševanje še naprej čaka na odgovor
```

### US-09: Pregled in preklic najemov

**Kot** izposojevalec **želim** videti stanje svojih najemov in preklicati povpraševanje, **da** vem, pri čem sem.

**Prioriteta:** Must

```gherkin
Scenario: Preklic povpraševanja
  Given moje povpraševanje čaka na odgovor
  When tapnem »Prekliči« in preklic potrdim
  Then povpraševanja ne vidiva več ne jaz ne lastnik

Scenario: Potrjenega najema ni mogoče preklicati v aplikaciji
  Given je lastnik moj najem potrdil
  When odprem »Moji najemi«
  Then gumba »Prekliči« ni, vidim pa navodila za prevzem in lastnikovo telefonsko številko
```

### US-10: Klic druge strani

**Kot** udeleženec potrjenega najema **želim** poklicati drugo stran, **da** se dogovoriva o podrobnostih.

**Prioriteta:** Should

```gherkin
Scenario: Potrjen najem
  Given je najem potrjen
  When tapnem telefonsko številko
  Then telefon ponudi klic te številke

Scenario: Najem še ni potrjen
  Given povpraševanje čaka na odgovor
  When lastnik ali izposojevalec odpre seznam
  Then vidi uporabniško ime druge strani, telefonske številke pa ne
```

### US-11: Zemljevid orodja

**Kot** izposojevalec **želim** orodje videti na zemljevidu, **da** najdem tisto, ki je blizu.

**Prioriteta:** Should

```gherkin
Scenario: Odpiranje orodja z zemljevida
  Given ima orodje »Vrtalnik« vpisano lokacijo
  When v zavihku »Zemljevid« tapnem njegovo oznako in nato oblaček
  Then se odpre stran orodja »Vrtalnik«

Scenario: Orodje brez lokacije
  Given nobeno orodje nima vpisane lokacije
  When odprem zavihek »Zemljevid«
  Then se izpiše »Nobeno orodje še nima lokacije.«
```

### US-12: Lokacija prevzema

**Kot** lastnik **želim** na zemljevidu označiti približen kraj prevzema, **da** orodje najdejo ljudje v bližini, natančnega naslova pa ne razkrijem.

**Prioriteta:** Should

```gherkin
Scenario: Označena lokacija
  Given sem na zaslonu »Novo orodje« in so obvezna polja izpolnjena
  When tapnem na zemljevid in nato »Shrani«
  Then se orodje pokaže na zemljevidu, lokacija pa je zaokrožena na tri decimalke (približno 100 m)

Scenario: Brez lokacije
  Given sem na zaslonu »Novo orodje« in so obvezna polja izpolnjena
  When zemljevida ne tapnem in tapnem »Shrani«
  Then se orodje shrani in je vidno na seznamu, na zemljevidu pa ne
```

### Won't (zavestno izpuščeno)

- Plačevanje v aplikaciji: zahteva ponudnika plačil in preverjanje uporabnikov, uporabnika se plačilo dogovorita ob prevzemu.
- Sporočila: po potrditvi se uporabnika pokličeta, zato za osnovni najem niso nujna.
- Lokacija telefona in razvrščanje po razdalji: uporabnik zemljevid premakne sam, zato aplikaciji ni treba zahtevati dovoljenja za lokacijo.
- Ocene in prijava škode: smiselne so šele, ko ima aplikacija več uporabnikov in zaključene najeme.

---

## 3. Nefunkcionalne zahteve

| Oznaka | Kategorija | Zahteva | Kako preverimo |
|---|---|---|---|
| NFR-01 | Zmogljivost | Seznam 50 orodij se na iPhonu v istem omrežju Wi-Fi kot strežnik prikaže v manj kot 2 s po odprtju zavihka. | Štoparica, 5 ponovitev |
| NFR-02 | Varnost (MASVS-AUTH) | Uporabnik lahko spremeni ali izbriše samo svoje orodje, na povpraševanje pa odgovori samo lastnik orodja. To preverja baza, ne le aplikacija. | Neposredni klici API s tretjim računom |
| NFR-03 | Varnost (MASVS-NETWORK) | Zunaj razvojnega okolja poteka vsa komunikacija s strežnikom prek HTTPS. Med razvojem strežnik teče v domačem omrežju prek HTTP. | Pregled naslova strežnika v nastavitvah |
| NFR-04 | Varnost (MASVS-STORAGE) | V repozitoriju ni skrivnih ključev. Aplikacija vsebuje samo javni ključ, geslo pa se na napravi ne shrani. | Pregled repozitorija in kode |
| NFR-05 | Zasebnost (MASVS-PRIVACY) | Telefonsko številko vidi samo druga stran potrjenega najema. Lokacija prevzema je shranjena na največ tri decimalke. | Neposredni klici API pred potrditvijo in po njej, pregled vrednosti v bazi |
| NFR-06 | Zanesljivost | Istega orodja ni mogoče potrditi dvema osebama za isti dan, tudi če odgovora prispeta hkrati. | Potrditev dveh prekrivajočih se povpraševanj |
| NFR-07 | Zanesljivost | Brez povezave aplikacija v 15 s izpiše sporočilo in se ne zapre. Že naloženi seznam ostane viden. | Letalski način |
| NFR-08 | Uporabnost | Na zaslonih z obrazcem so vnosna polja in gumbi v spodnji polovici zaslona, tipkovnica pa ne prekrije polja, v katero pišemo. | Ročni pregled na iPhonu |
| NFR-09 | Dostopnost | Glavni gumbi so visoki vsaj 44 pt in imajo vlogo gumba za VoiceOver. | Pregled sloga gumba, VoiceOver |
| NFR-10 | Združljivost | Najnižja podprta različica je iOS 16.4, kot jo zahteva Expo SDK 58. | Zagon na iPhonu |
| NFR-11 | Berljivost | Vsako vnosno polje ima stalno vidno oznako. Aplikacija je vedno v svetlem videzu, tudi če je telefon v temnem. | Pregled obrazcev na telefonu v temnem načinu |

### 3.1 Osebni podatki in dovoljenja

| Podatek ali dovoljenje | Zakaj ga potrebujemo | Kdaj ga zahtevamo | Kje je shranjen |
|---|---|---|---|
| E-naslov in geslo | Prijava | Ob registraciji | Na strežniku, geslo samo kot zgoščena vrednost |
| Uporabniško ime | Da druga stran ve, s kom se dogovarja | Ob registraciji | Na strežniku, vidno prijavljenim |
| Telefonska številka | Dogovor o prevzemu | Ob registraciji | Na strežniku, vidna drugi strani potrjenega najema |
| Lokacija prevzema | Prikaz orodja na zemljevidu | Ko lastnik tapne na zemljevid, ni obvezna | Na strežniku, zaokrožena na približno 100 m, vidna vsem |
| Fotografija orodja | Prikaz orodja | Ko uporabnik tapne »Izberi fotografijo« | Na strežniku, dostopna vsakomur s povezavo |
| Seja prijave | Da uporabnik ostane prijavljen | Ob prijavi | Na napravi, do odjave |

Aplikacija ne zahteva dovoljenja za lokacijo, kamero ali obvestila. Lokacija prevzema je točka, ki jo lastnik sam izbere, in ne lokacija telefona. Fotografijo uporabnik izbere v sistemskem izbirniku iOS, ki aplikaciji preda samo izbrano sliko. Če izbirnik zapre, se orodje lahko shrani brez fotografije.

---

## 4. Uporabniški vmesnik

### 4.1 Tok zaslonov

```mermaid
flowchart LR
    P[Prijava] -->|prijava| R[Raziskuj]
    P -->|Ustvari račun| A[Nov račun]
    A -->|račun ustvarjen| R
    R <-->|zavihki| Z[Zemljevid]
    Z <-->|zavihki| N[Moji najemi]
    N <-->|zavihki| M[Moje orodje]
    R -->|tap na orodje| T[Stran orodja]
    Z -->|tap na oblaček| T
    M -->|tap na orodje| T
    T -->|Rezerviraj| B[Rezervacija]
    B -->|poslano| T
    M -->|Dodaj orodje| D[Novo orodje]
    T -->|Uredi| U[Uredi orodje]
    M -->|Povpraševanja| Q[Povpraševanja]
    M -->|Profil| F[Profil]
    F -->|Odjava| P
```

### 4.2 Zasloni

Slike so narejene iz kode aplikacije v brskalniku s preizkusnimi podatki. Vrstica z zavihki, izbirnik datuma, zemljevid in fotografije so na njih narisani poenostavljeno, na iPhonu so sistemski.

#### Prijava

<img src="img/prijava.png" alt="Prijava" width="260">

Uporabnik se prijavi ali odpre zaslon za nov račun. **Pokriva:** US-01

#### Nov račun

<img src="img/nov-racun.png" alt="Nov račun" width="260">

Uporabnik ustvari račun in izbere uporabniško ime. **Pokriva:** US-01, US-02

#### Raziskuj

<img src="img/raziskuj.png" alt="Raziskuj" width="260">

Uporabnik pregleda orodje in odpre tisto, ki ga zanima. **Pokriva:** US-03

#### Zemljevid

<img src="img/zemljevid.png" alt="Zemljevid" width="260">

Uporabnik na zemljevidu Slovenije vidi orodje z vpisano lokacijo in ga odpre s tapom na oblaček. **Pokriva:** US-11

#### Stran orodja

<img src="img/stran-orodja.png" alt="Stran orodja" width="260">

Izposojevalec vidi podrobnosti in odpre rezervacijo. Lastnik ima namesto gumba »Rezerviraj« gumba »Izbriši« in »Uredi«. **Pokriva:** US-03, US-05, US-06, US-07

#### Rezervacija

<img src="img/rezervacija.png" alt="Rezervacija" width="260">

Izposojevalec vidi zasedene dni, izbere svoje in preveri ceno. **Pokriva:** US-07

#### Moji najemi

<img src="img/moji-najemi.png" alt="Moji najemi" width="260">

Izposojevalec vidi stanje najemov, prekliče čakajoče povpraševanje ali pokliče lastnika. **Pokriva:** US-09, US-10

#### Moje orodje

<img src="img/moje-orodje.png" alt="Moje orodje" width="260">

Lastnik vidi svoje orodje in število čakajočih povpraševanj. Od tu odpre tudi profil. **Pokriva:** US-04, US-08

#### Povpraševanja

<img src="img/povprasevanja.png" alt="Povpraševanja" width="260">

Lastnik povpraševanje potrdi ali zavrne, po potrditvi pa lahko pokliče izposojevalca. **Pokriva:** US-08, US-10

#### Novo orodje

<img src="img/novo-orodje.png" alt="Novo orodje" width="260">

Lastnik vpiše podatke in po želji izbere fotografijo in lokacijo prevzema. **Pokriva:** US-04, US-12

#### Uredi orodje

<img src="img/uredi-orodje.png" alt="Uredi orodje" width="260">

Isti obrazec kot pri novem orodju, le da je že izpolnjen. **Pokriva:** US-05, US-12

#### Profil

<img src="img/profil.png" alt="Profil" width="260">

Uporabnik spremeni uporabniško ime in telefon ali se odjavi. **Pokriva:** US-01, US-02

---

## 5. Arhitektura

### 5.1 Kontekst (C4, raven 1)

```mermaid
flowchart TB
    L([Lastnik]) -->|objavi orodje, odgovarja na povpraševanja| APP[Borrow<br/>mobilna aplikacija]
    I([Izposojevalec]) -->|išče orodje, pošilja povpraševanja| APP
    APP -->|HTTP ali HTTPS, JSON| S[Supabase<br/>prijava, baza, datoteke]
    APP -->|povezava tel:| T[Telefon<br/>klic druge strani]
    APP -->|prikaz zemljevida| AM[Apple Maps]
```

### 5.2 Vsebniki (C4, raven 2)

Lastnega strežniškega programa nimamo. Uporabljamo Supabase, ki iz podatkovne baze sam naredi API. Pravila, kdo sme kaj, so zapisana v bazi (Row Level Security), zato veljajo tudi za nekoga, ki bi API klical mimo aplikacije.

```mermaid
flowchart LR
    APP[Borrow<br/>React Native, Expo] -->|JSON| AUTH[Supabase Auth<br/>prijava]
    APP -->|JSON| REST[Supabase REST API<br/>PostgREST]
    APP -->|slike| ST[Supabase Storage<br/>vedro photos]
    AUTH --> DB[(PostgreSQL)]
    REST --> DB
    ST --> DB
    APP -->|MapKit| AM[Apple Maps]
    APP --> LS[(SQLite na napravi<br/>seja prijave)]
```

### 5.3 Plasti aplikacije

Zasloni so v mapi `app/`, kjer Expo Router iz datotek naredi poti, skupni gradniki pa v `components/`. Stanje zaslona hranimo s `useState` iz Reacta, kar je pri nas vloga ViewModela: podatki, sporočilo in nalaganje. Mapa `data/` je repozitorij: edina pozna imena tabel in kliče Supabase, zasloni pa kličejo le njene funkcije, na primer `getTools` ali `addBooking`. Kdaj se podatki naložijo, določa skupna funkcija `useLoad` v `lib/use-load.ts`: ob odprtju zaslona in ob vsaki vrnitvi nanj. Povezavo s strežnikom ustvari `lib/supabase.ts` s knjižnico `@supabase/supabase-js`, seja pa se shrani s knjižnico `expo-sqlite`.

```mermaid
flowchart LR
    UI[Zasloni in gradniki<br/>app/, components/] --> VM[Stanje zaslona<br/>useState, useEffect]
    VM --> R[Repozitorij<br/>data/]
    R --> C[Povezava<br/>lib/supabase.ts]
    C --> N[Oddaljeni vir<br/>Supabase]
    C --> L[(Lokalni vir<br/>expo-sqlite, samo seja)]
```

---

## 6. Podatkovni model

```mermaid
erDiagram
    USERS ||--o| PROFILES : "ima"
    PROFILES ||--o| PHONES : "ima"
    PROFILES |o--o{ TOOLS : "je lastnik"
    PROFILES ||--o{ BOOKINGS : "si izposodi"
    TOOLS ||--o{ BOOKINGS : "je rezervirano"
    PROFILES {
        uuid id PK
        text username UK
    }
    PHONES {
        uuid id PK
        text phone
    }
    TOOLS {
        uuid id PK
        uuid owner_id FK
        text title
        text description
        text area
        integer price_per_day
        text photo
        double latitude
        double longitude
    }
    BOOKINGS {
        uuid id PK
        uuid tool_id FK
        uuid borrower_id FK
        date start_date
        date end_date
        text status
        text pickup_note
    }
```

Tabelo uporabnikov (`auth.users`) z e-naslovom in zgoščenim geslom upravlja Supabase Auth.

### Profil (`profiles`)

| Atribut | Tip | Obvezen | Opis |
|---|---|---|---|
| id | uuid | da | Isti kot pri računu |
| username | text | da | Uporabniško ime, 3 do 20 znakov brez presledkov. Enako ime ni mogoče, tudi z drugačnimi velikimi in malimi črkami. |

### Telefon (`phones`)

Ločena tabela, ker ima strožje pravilo branja kot uporabniško ime.

| Atribut | Tip | Obvezen | Opis |
|---|---|---|---|
| id | uuid | da | Isti kot pri profilu |
| phone | text | da | Telefonska številka |

### Orodje (`tools`)

| Atribut | Tip | Obvezen | Opis |
|---|---|---|---|
| id | uuid | da | Določi ga baza |
| owner_id | uuid | ne | Lastnik. Prazen je le pri začetnih primerih orodja, ki jih ni mogoče rezervirati. |
| title | text | da | Ime orodja |
| description | text | da | Opis |
| area | text | da | Kraj, zapisan kot besedilo |
| price_per_day | integer | da | Cena na dan v celih evrih |
| photo | text | ne | Ime datoteke v vedru `photos` |
| latitude | double precision | ne | Zemljepisna širina prevzema, zaokrožena na tri decimalke |
| longitude | double precision | ne | Zemljepisna dolžina prevzema, zaokrožena na tri decimalke |

### Rezervacija (`bookings`)

| Atribut | Tip | Obvezen | Opis |
|---|---|---|---|
| id | uuid | da | Določi ga baza |
| tool_id | uuid | da | Rezervirano orodje |
| borrower_id | uuid | da | Izposojevalec |
| start_date | date | da | Prvi dan |
| end_date | date | da | Zadnji dan, ne sme biti pred prvim |
| status | text | da | `requested`, `accepted` ali `declined` |
| pickup_note | text | ne | Navodila za prevzem |

**Hramba:** vsi podatki so na strežniku, na napravi je samo seja prijave. Ker lokalne kopije ni, do konfliktov med napravo in strežnikom ne pride. Ob izbrisu orodja baza izbriše tudi njegove rezervacije, aplikacija pa njegovo fotografijo.

---

## 7. Zunanji vmesniki

### 7.1 Supabase

| | |
|---|---|
| **Namen** | Prijava, podatki in fotografije |
| **Dokumentacija** | https://supabase.com/docs |
| **Avtentikacija** | Javni ključ aplikacije in žeton prijavljenega uporabnika (JWT) |
| **Omejitve** | Strežnik teče lokalno, zato plačljivih omejitev ni. Nastavitve so v `supabase/config.jsonc`. |

API ni naš program, ampak ga PostgREST naredi iz tabel, zato ločene datoteke `openapi.yaml` nimamo. Tabele in pravila so zapisani v `supabase/migrations/`.

**Zahteva** (pošiljanje povpraševanja):

```http
POST /rest/v1/bookings
apikey: <javni ključ>
Authorization: Bearer <žeton uporabnika>
Content-Type: application/json

{ "tool_id": "7b1f…", "start_date": "2027-01-06", "end_date": "2027-01-08" }
```

**Odgovor:** `201 Created` brez vsebine. Stanje `requested` in izposojevalca določi baza.

**Zahteva** (moji najemi):

```http
GET /rest/v1/bookings?select=*,tools(title)&borrower_id=eq.<moj id>&order=start_date.desc
```

**Odgovor** (samo polja, ki jih uporabljamo; prava zahteva vključi še uporabniško ime in telefon lastnika):

```json
[
  {
    "id": "c02e…",
    "start_date": "2027-01-06",
    "end_date": "2027-01-08",
    "status": "accepted",
    "pickup_note": "Pri šoli ob 9h",
    "tools": { "title": "Vrtalnik" }
  }
]
```

**Napake:**

| Napaka | Kaj stori aplikacija |
|---|---|
| Ni povezave ali strežnik ne odgovori | Seznam izpiše »Ni povezave. Povleci navzdol za nov poskus.«, prijava »Ni povezave.«, drugi obrazci pa »Ni uspelo. Preveri povezavo.« Vneseni podatki ostanejo. |
| 400 pri prijavi | »Ni uspelo. Preveri e-naslov in geslo.« |
| 409, koda `23P01` | Najem se prekriva s potrjenim: »Orodje je za te dni že oddano.« |
| 409, koda `23505` | »To uporabniško ime je zasedeno.« |
| 409, koda `23503` | Uporabnik še nima profila: »Najprej izpolni profil«. |

### 7.2 API-ji naprave

| API | Dovoljenje | Za kaj |
|---|---|---|
| Izbirnik fotografij (`expo-image-picker`) | ni potrebno | Lokacija prevzema | Prikaz orodja na zemljevidu | Ko lastnik tapne na zemljevid, ni obvezna | Na strežniku, zaokrožena na približno 100 m, vidna vsem |
| Fotografija orodja |
| Izbirnik datuma (`@react-native-community/datetimepicker`) | ni potrebno | Dnevi najema |
| Zemljevid Apple Maps (`react-native-maps`) | ni potrebno, ne uporabljamo lokacije telefona | Prikaz orodja in izbira kraja prevzema |
| Klic (`tel:` prek `Linking`) | ni potrebno, klic potrdi uporabnik | Klic druge strani |

---

## 8. Dinamika

### 8.1 Pošiljanje povpraševanja

```mermaid
sequenceDiagram
    actor I as Izposojevalec
    participant A as Borrow
    participant S as Supabase
    I->>A: odpre rezervacijo orodja
    A->>S: taken_days(orodje)
    S-->>A: zasedeni dnevi
    I->>A: izbere dni in tapne Pošlji povpraševanje
    alt dnevi so zasedeni
        A-->>I: Orodje je za te dni že oddano.
    else dnevi so prosti
        A->>S: POST bookings
        alt uspeh
            S-->>A: 201 Created
            A-->>I: Povpraševanje je poslano
        else ni povezave
            A-->>I: Ni uspelo. Preveri povezavo.
        end
    end
```

### 8.2 Potrditev povpraševanja

```mermaid
sequenceDiagram
    actor L as Lastnik
    participant A as Borrow
    participant S as Supabase
    L->>A: tapne Potrdi
    A-->>L: vprašanje Kje in kdaj je prevzem?
    L->>A: vpiše navodila in potrdi
    A->>S: PATCH bookings, status accepted
    alt dnevi so prosti
        S-->>A: 204 No Content
        A->>S: GET bookings
        S-->>A: osvežen seznam
        A-->>L: stanje Potrjeno
    else dnevi se prekrivajo s potrjenim najemom
        S-->>A: 409, koda 23P01
        A-->>L: Orodje je za te dni že oddano.
    else ni povezave
        A-->>L: Ni uspelo. Preveri povezavo.
    end
```

### 8.3 Stanja: rezervacija

```mermaid
stateDiagram-v2
    state "Čaka na odgovor (requested)" as requested
    state "Potrjeno (accepted)" as accepted
    state "Zavrnjeno (declined)" as declined
    [*] --> requested : izposojevalec pošlje povpraševanje
    requested --> accepted : lastnik potrdi, dnevi so prosti
    requested --> declined : lastnik zavrne
    requested --> [*] : izposojevalec prekliče
    accepted --> [*]
    declined --> [*]
```

### 8.4 Algoritem: cena in prekrivanje najemov

- **Vhod:** prvi dan `od` in zadnji dan `do` (datuma), cena na dan v evrih (celo število), potrjeni najemi istega orodja
- **Izhod:** število dni, skupna cena v evrih in podatek, ali so dnevi prosti
- **Pravilo:** `dni = do − od + 1`, `cena = dni × cena na dan`. Najema A in B se prekrivata, če velja `A.od ≤ B.do` in `B.od ≤ A.do`.
- **Robni primeri:** isti dan za prevzem in vračilo je 1 dan. Zadnji dan enega najema ne more biti prvi dan drugega. Zavrnjena in čakajoča povpraševanja dni ne zasedejo.
- **Primer:** 6. do 8. januar po 5 € je 3 × 5 = 15 €. Najem 8. do 9. januar se s tem prekriva (8 ≤ 8 in 6 ≤ 9), najem 9. do 10. januar pa ne (9 ≤ 8 ne velja).

Prekrivanje preveri aplikacija pred pošiljanjem, dokončno pa baza z omejitvijo `no_double_booking`, ki prekrivajočo se potrditev zavrne.

---

## 9. Sledljivost

Koda vseh zgodb je napisana. Zgodba dobi stanje »narejeno«, ko so njeni scenariji preverjeni na iPhonu.

| Zgodba | Prioriteta | Zasloni | Preverjanje | Stanje |
|---|---|---|---|---|
| US-01 | Must | Prijava, Nov račun, Profil | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-02 | Must | Nov račun, Profil | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-03 | Must | Raziskuj, Stran orodja | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-04 | Must | Novo orodje, Moje orodje | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-05 | Should | Uredi orodje | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-06 | Should | Stran orodja | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-07 | Must | Rezervacija | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-08 | Must | Povpraševanja | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-09 | Must | Moji najemi | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-10 | Should | Moji najemi, Povpraševanja | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-11 | Should | Zemljevid, Stran orodja | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |
| US-12 | Should | Novo orodje, Uredi orodje | ročni test po scenarijih | v delu, čaka preizkus na iPhonu |

---

## 10. Zgodovina sprememb

| Različica | Datum | Spremembe |
|---|---|---|
| 0.1 | 2. 1. 2027 | Prva različica |
| 0.2 | 2. 1. 2027 | Uporabniška imena, zemljevid in lokacija prevzema, nove slike zaslonov |
