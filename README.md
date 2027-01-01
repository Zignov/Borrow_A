# Borrow

Aplikacija za iPhone, v kateri lastniki oddajajo orodje, drugi pa si ga rezervirajo za izbrane dni.

Opis aplikacije: [docs/SPECIFIKACIJA.md](docs/SPECIFIKACIJA.md)

## Zagon

Potrebuješ Node.js, Docker in aplikacijo Expo Go na iPhonu. Telefon in računalnik morata biti v istem omrežju.

1. Namesti knjižnice: `npm install`
2. Zaženi bazo: `npx supabase start`
3. Ustvari datoteko `.env` z naslovom računalnika in javnim ključem, ki ga izpiše prejšnji ukaz:

   ```
   EXPO_PUBLIC_SUPABASE_URL=http://<naslov računalnika>:54321
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<javni ključ>
   ```

4. Zaženi aplikacijo: `npx expo start` in s telefonom poskeniraj kodo QR.

## Mape

| Mapa | Kaj je v njej |
|---|---|
| `app/` | zasloni |
| `components/` | skupni gradniki zaslonov |
| `data/` | branje in shranjevanje podatkov |
| `lib/` | povezava s strežnikom in pomožne funkcije |
| `supabase/migrations/` | tabele in pravila v bazi |
