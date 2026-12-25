# Headache Insights

Lokaal hoofdpijndagboek voor Home Assistant met een generieke CSV-import. De
kaart ondersteunt starten, stoppen, achteraf toevoegen, aanpassen, verwijderen,
periode- en typefilters en kernstatistieken. Pijnscore 0 telt mee. Een
historische registratie zonder eindtijd heeft onbekende duur.

## Installatie

De opgegeven minimumversie is Home Assistant 2026.12.3, de versie waarop
het pakket is getest. De repository volgt de HACS-indeling die ook de
ingebouwde Marketplace gebruikt. Home Assistant vanaf 2026.11 blokkeert
de losse HACS-integratie ten gunste van Marketplace.
[Repository-indeling en installatiebeperkingen](https://contributors.home-assistant.io/marketplace/reference/repository-structure/)

### Home Assistant Marketplace

Open de [repository in Marketplace](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mariobrosch&repository=headache-insights&category=integration)
en voeg die toe als aangepaste repository. Voor installatie vanuit een
aangepaste repository vraagt Marketplace om een gekoppeld GitHub-account.
Installeer de nieuwste versie, voeg de integratie toe via **Instellingen → Apparaten en diensten**
en voeg de dashboardresource toe zoals hieronder beschreven.

### Lokaal installatiepakket

Pak het archief uit. Kopieer de map
`custom_components/headache_insights` naar `<config>/custom_components/` van een
Home Assistant-installatie. Herstart HA en voeg **Headache Insights** toe via
**Instellingen → Apparaten en diensten → Integratie toevoegen**. Zet indien
nodig de geavanceerde modus van je HA-profiel aan om dashboardresources te
beheren. Voeg de resource `/headache_insights/card.js` als **JavaScript-module**
toe via **Instellingen → Dashboards → Resources**. Voeg daarna de kaart
**Headache Insights** toe of gebruik in de kaarteditor het type
`custom:headache-insights-card`. De gebundelde kaart wordt lokaal geladen.
[Home Assistant-documentatie over aangepaste kaarten](https://contributors.home-assistant.io/frontend/custom-ui/card/)

## Keuzes

- Eén HA-configuratie-entry voor de installatie. Per HA-account ontstaat bij
  de eerste registratie een eigen profiel. De WebSocket-verbinding bepaalt
  de eigenaar. De kaart gebruikt de tijdzone van de browser voor kalenderdagen.
  [HA-documentatie over config flows](https://contributors.home-assistant.io/core/integrations/config-flow/)
  [HA-documentatie over WebSocket-commando's](https://contributors.home-assistant.io/frontend/extending/websocket-api/)
- SQLite in `.storage/headache_insights.sqlite3`, met bestandsmodus 0600,
  transacties in een executor en een schema-versie. De database blijft
  behouden bij het verwijderen van de integratie. Met **Mijn dagboek wissen**
  verwijder je de registraties en persoonlijke instellingen van je eigen account uit de actieve database.
  HA- en hostbeheerders hebben toegang tot opslag. Back-ups kunnen oudere
  gegevens bevatten. Bewaar en herstel de database met gestopte HA als je
  handmatig een kopie maakt. De automatische HA-back-up en het herstelpad
  zijn nog niet getest.
- De TypeScript/Lit-kaart houdt gegevens in geheugen en wist die bij het
  wisselen van account. De integratie publiceert geen dagboekgegevens als
  entiteiten. Ontwikkel en test met synthetische gegevens.
- Brondata en dagboek blijven in de eigen HA-configuratie, buiten het installatiepakket.

## Aanvallen uit een CSV importeren

Open **CSV importeren** in de Headache Insights-kaart. Kies een bestand van
maximaal 192 KiB (1000 gegevensrijen, maximaal 64 kolommen). Controleer de
voorgestelde tekstcodering, headerregel en kolomkoppelingen. De wizard begint met **Migraine Buddy (NL/EN)** en stelt bij een herkende
export de kolomkoppelingen en datum-/duurformaten voor. Bij andere CSV’s
valt de wizard terug op de generieke indeling.
Kolom `#` wordt behandeld als rijnummer. Locatiehashkolommen staan standaard
buiten de preset.

Selecteer bij een onbekende indeling de startkolom en eventueel aparte
kolommen voor tijd, offset, eindtijd of duur. Open **Datums, getallen en
labels** voor de interpretatie van lokale tijden, duur, pijnscore en
labelgroepen. Een tweecijferig jaar vereist expliciete selectie of controle
van het voorgestelde datumformaat. Je kunt je eigen koppelingen opslaan en
hergebruiken bij dezelfde headers.

Maak een preview en controleer de rijen. Je kunt bronwaarden corrigeren en
daarna de preview opnieuw maken. Identieke rijen worden overgeslagen.
Bij een mogelijke match kies je overslaan, toevoegen of, bij één geschikt
bestaand record, bijwerken. Een eerder verwijderde registratie vraagt een
expliciete keuze om opnieuw toe te voegen. Opslaan vereist bevestiging.
Via **Eerdere batches** kun je een batch terugdraaien zolang de betrokken
registraties sindsdien dezelfde versie hebben. Bij een conflict blijft de
hele batch behouden.

De CSV wordt lokaal via de geauthenticeerde HA-WebSocket verwerkt. Preview
en bronbestand worden niet opgeslagen. De database bewaart wel de
genormaliseerde registraties, importinstellingen, ontdubbelingskenmerken
en vorige versies die nodig zijn om een update terug te draaien. De preset
is getest met synthetische Nederlandse en Engelse voorbeelden.
[Migraine Buddy-instructies voor exporteren](https://migrainebuddy.com/help-center/category/account-data/)

## Historische sensormetingen importeren

Kies in dezelfde **CSV-importwizard** het importtype **Historische
sensormetingen**. Deze gegevens komen in je eigen meetoverzicht, onder
**Opgeslagen CSV-metingen**.

- **Long-form** bevat één meting per regel. Koppel het meettijdstip en de
  waarde. Selecteer kolommen voor bron, meetcategorie en eenheid, of geef
  daarvoor vaste waarden op. Een kwaliteitskolom is optioneel.
- **Wide-form** bevat een tijdstip en meerdere meetkolommen per regel.
  Voeg maximaal acht meetkolommen toe en geef elk een eigen categorie en
  eenheid. Kies een bronkolom of één vaste bronnaam.

De preview controleert elk meetpunt afzonderlijk. Een lege waarde blijft
onbekend en nul blijft nul. De combinatie van bron, meetcategorie en
tijdstip identificeert de meting. Bij een afwijkende waarde, eenheid of
kwaliteit kies je expliciet of je de bestaande meting bijwerkt. De wizard bewaart de eenheid zoals aangeleverd. Per bestand kun je maximaal 4000 meetpunten verwerken.

Via **Eerdere batches** kun je imports terugdraaien zolang de betrokken
metingen dezelfde versie hebben. CSV-metingen blijven op hun oorspronkelijke
tijdstip bewaard, los van de uurlijkse HA-bronhistorie en het aanvalsdagboek.

## Je dagboek exporteren

Open **Privacy → Mijn dagboek als CSV downloaden**. De export bevat alle
registraties van je ingelogde account, ongeacht de geselecteerde periode.
Bij een groot dagboek verschijnt **Volgend CSV-deel downloaden**. Elk deel
heeft een eigen header en past binnen de limieten van de importwizard.

Het open formaat **Headache Insights v1** gebruikt UTF-8, komma's, een
header die begint met `headache_insights_v1`, en ISO 8601-tijdstempels met
offset. De kolommen bevatten de registratie-ID, begin- en eindtijd,
tijdzone, status, pijnscore en vrije velden. Een leeg eindveld betekent
onbekende duur. Een actief geëxporteerde aanval blijft in de CSV herkenbaar
aan `status=active` en wordt bij import een historische registratie met
onbekende duur. Lege pijnscores blijven leeg en een pijnscore van 0 blijft 0.

De wizard herkent het formaat automatisch en verwerkt elk CSV-deel apart.
Vrije tekst die een spreadsheet als formule kan behandelen krijgt een
beschermende apostrof. De preset herstelt die tekst bij herimport. Bewaar
het originele CSV-bestand als je het later wilt importeren.

## Optionele HA-bronnen koppelen

Open **Mijn HA-bronnen → Bron toevoegen** in de kaart. Zoek op naam of
entiteits-ID, kies de numerieke entiteitswaarde of een numeriek attribuut en
geef het je eigen meetcategorie. **Waarde bekijken** toont wat Home Assistant
op dit moment meldt. Je kunt meerdere koppelingen opslaan en ze later
aanpassen, uitschakelen of verwijderen. De koppelingen zijn per account.
Headache Insights controleert bij zoeken, lezen en koppelen je HA-leesrecht.
[Home Assistant-documentatie over entiteitsrechten](https://contributors.home-assistant.io/core/internals/permissions/)

Gebruik bijvoorbeeld een numerieke sensor van een andere integratie, of
`pressure` op een weerentiteit. Als HA een eenheid meldt, bewaart de kaart
die bij de koppeling. Bij attributen zonder bijbehorende eenheid kun je zelf
de eenheid invoeren. Bij een afwijkende HA-eenheid toont de kaart een
melding en houdt ze de waarde tegen. De weergegeven tijd komt van HA en
kan afwijken van de werkelijke meettijd. Stel per bron in na hoeveel
minuten een HA-waarde als verouderd geldt.

### Historische metingen

Vink **Nieuwe metingen lokaal bewaren** aan per bron. Deze keuze staat
standaard uit en werkt vanaf het inschakelen. Via **Historie bekijken →
Recorder-historie ophalen** kun je daarnaast handmatig een periode (maximaal
31 dagen) importeren voor een ingeschakelde bron. Recorder moet die entiteit
en periode zelf hebben opgeslagen. Zowel numerieke entiteitswaarden als
attribuutwijzigingen kunnen worden opgehaald. De import toont hoeveel
uurvakken geldige gegevens bevatten. [Home Assistant Recorder](https://www.home-assistant.io/integrations/recorder/)

Headache Insights bewaart per bronversie en UTC-uur de laatste geldige waarde,
de eenheid, het HA-tijdstip en de herkomst. Een onbekende waarde krijgt geen
nul en lege uren blijven leeg. De HA-tijd is het tijdstip van de melding,
dat kan afwijken van de werkelijke meettijd. Opnieuw importeren maakt geen
dubbele uurvakken. Een nieuwere lokale meting heeft voorrang op oudere
Recorder-data. Bij een gewijzigde bronkoppeling blijven eerdere metingen
herkenbaar aan hun oorspronkelijke categorie, entiteit en eenheid.

De metingen staan per account in de lokale SQLite-database met bestandsmodus
0600. De integratie controleert HA-leesrechten bij opslag en uitlezen, gebruikt
SQLite secure-delete en houdt tijdelijke SQLite-tabellen in geheugen.
Hostbeheerders en houders van HA-back-ups kunnen deze gegevens inzien.
Versleuteling in rust is afhankelijk van de host en back-upopslag.
**Opgeslagen metingen wissen** verwijdert de lokale historie van een bron.
Het uitschakelen van opslag stopt nieuwe metingen en behoudt bestaande
metingen. Een bron verwijderen wist ook de lokale historie van die bron.
Recorder en oudere back-ups houden hun eigen kopieën en bewaarbeleid.

## Maandtrends en periodevergelijking

Het dashboard toont de twaalf maanden tot en met het gekozen einde.
De laatste maand kan gedeeltelijk zijn. Het typefilter geldt ook voor
de trends en de vergelijkingen. De geselecteerde periode wordt vergeleken
met dezelfde hoeveelheid kalenderdagen direct ervoor en vanaf dezelfde
kalenderdatum een jaar eerder. Een lopende periode telt tot en met
vandaag. Bij 29 februari begint de vergelijking een jaar eerder op
28 februari.

De vergelijking toont starts, dagen met registratie, unieke duur en
gemiddelde pijn met het aantal ingevulde scores. Zonder registraties
is het verschil onbekend. Bij een referentieperiode met registraties
maar zonder starts verschijnt alleen het absolute verschil.

## Persoonlijk maandoverzicht

Open **Maandoverzicht** onder de analyse. Standaard zie je de laatst
afgesloten maand. Je kunt oudere maanden selecteren. Het overzicht
gebruikt alle aanvalstypen van je eigen account en vergelijkt de hele
maand met de vorige maand en dezelfde maand een jaar eerder.

Het overzicht toont starts, dagen, bruto en unieke duur, pijnscores en
dekking van de detailvelden. De meest gemelde typen, factoren, symptomen,
impact, medicatie en verlichting zijn geteld per aanval die in de maand
begon. Per veld zie je hoeveel starts een ingevulde waarde hebben. Bij het
openen en vernieuwen wordt het overzicht opnieuw uit het dagboek berekend.

## Ontwikkelen en testen

Bouw de kaart met `npm ci && npm run build` vanuit `frontend/`.
Maak daarna lokaal het installatiepakket met `python3 scripts/package.py`.
Het archief verschijnt in `dist/`. Draai de
synthetische tests vanuit de projectmap met de gecontroleerde lokale
HA-containerimage:

```sh
docker run --rm --pull never --network none -v "$PWD:/app:ro" -w /app \
  --entrypoint python ghcr.io/home-assistant/home-assistant:latest \
  -m unittest discover -s tests -v
docker run --rm --pull never --network none -v "$PWD:/app:ro" -w /app \
  --entrypoint python ghcr.io/home-assistant/home-assistant:latest \
  tests/ha_smoke.py
```

De smoke-test gebruikt een tijdelijke configuratie, een lokale HTTP-server
en twee synthetische accounts. Controleer in een browser op mobiel formaat
de start/stop-knoppen, toetsenbordbediening, accountwissel en donkere modus.

## Verkennende verbanden

Open **Verbanden bekijken** en kies een gekoppelde HA-bron of een eigen
reeks onder **CSV-import**. De analyse gebruikt maximaal 366 kalenderdagen.
CSV-reeksen blijven gescheiden op bron, meetcategorie en eenheid. Per UTC-uur
telt de laatste geldige CSV-waarde mee. Lege uren blijven leeg en de
oorspronkelijke metingen blijven bewaard. Per venster worden de 24 volledige UTC-uren vóór het betreffende
startuur vergeleken. Minstens 20 uurwaarden moeten bekend zijn. Per lokale
dag en reeks starts met telkens minder dan 24 uur ertussen telt alleen de
eerste start.

Referentievensters liggen binnen vier weken van de start op dezelfde lokale
weekdag en tijd, binnen dezelfde tijdhelft van de gekozen periode.
Een referentievenster mag geen geregistreerde aanval of de 24 uur daarna
raken. Elk gekoppeld startvenster heeft twee of drie eigen referentievensters.
De browser toont medianen en de middelste 50% zodra er ten minste 20
gematchte starts en 40 referentievensters zijn. Waar beide tijdhelften
voldoende gegevens bevatten, verschijnt het verschil ook per helft.

Een periode zonder geregistreerde aanval kan onvolledig zijn bijgehouden.
De uitkomst is beschrijvend.

### Optionele patroonmeldingen

Schakel meldingen in onder **Verbanden bekijken → Patroonmeldingen** en
kies een HA-bron. Meldingen staan standaard uit en verschijnen in je
eigen kaart. De kaart controleert bij openen en daarna elke 15 minuten
zolang de optie aan staat. Stille uren zijn instelbaar. Er verschijnt
hoogstens één melding per account per 24 uur.

Er is minimaal dezelfde datadekking nodig als voor de verkennende
analyse. Beide tijdhelften moeten hetzelfde teken van verschil hebben,
elk met minstens 5 gematchte starts en 10 referenties. Zowel de mediaan
van de laatste 24 volledige uren als een verse HA-meting moet passen bij
die richting in beide helften. De verse meting mag maximaal 60 minuten
oud zijn, of minder als de bron zo is ingesteld. CSV-reeksen blijven
beschikbaar voor analyse. Voor de melding is een actuele HA-bron nodig.

## Releases

De release-tag volgt het versienummer uit het manifest. De broncode
is beschikbaar onder de MIT-licentie.
[HACS-publicatievereisten](https://www.hacs.xyz/docs/publish/start/)
