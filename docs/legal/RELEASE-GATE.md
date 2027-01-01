# Právní a bezpečnostní brána před vydáním webu

Datum kontroly: 1. 1. 2027  
Repozitář: `Gasbyn/gasbyn-website`

## Co bylo možné ověřit v kódu

- Web je statický GitHub Pages web. V prohlédnuté struktuře není vlastní databáze, autentizace, platební brána ani serverová API pro účty.
- V kódu webu nebyla nalezena funkce, která by sama udělovala uživateli administrátorská práva nebo prováděla platbu.
- Přímé požadavky návštěvníkova prohlížeče na Kick API a GitHub Releases API byly odstraněny; údaje o počtech a vydání se čtou z `data.json`.
- Externí přehrávač Kick se načítá až po samostatném zaškrtnutí souhlasu a kliknutí.
- Skripty Google AdSense byly vypnuty. Google Analytics nebyl v kontrolovaném kódu nalezen.
- Původní Poppins font je zachován. Google AdSense skripty byly odstraněny; jiné funkce webu zůstávají.
- Objednávkový formulář merche je zachován: umí odeslat nezávaznou objednávku přes FormSubmit, včetně volby počtu kusů, výpočtu orientační ceny a kontaktních/doručovacích údajů. Konečnou cenu a dostupnost je nutné potvrdit ručně před platbou.
- Karty položek Kick Shopu mají samostatné tlačítko pro otevření detailu, ovladatelné klávesnicí.
- Přidán odkaz pro přeskočení navigace, viditelný fokus a oprava pravidel pro `prefers-reduced-motion`.
- V prohlédnutých stránkách nebyly nalezeny zákaznické recenze ani falešná hodnocení.

## Co nelze potvrdit pouze z kódu

- Zda má každá fotografie, ilustrace, logo a SVG soubor doloženou licenci pro komerční použití. Viz `ASSET-LICENCE-REGISTER.md`.
- Kdo je skutečným správcem osobních údajů a prodávajícím.
- Zda je prodej pravidelnou podnikatelskou činností, soukromým jednorázovým prodejem, nebo jej bude právně provozovat zákonný zástupce.
- Jestli jsou všechny údaje uváděné o produktu, skladu, dopravě a cenách aktuální.
- Zda má provozovatel uzavřené potřebné smlouvy se zpracovateli a správně nastavené účty třetích stran.

## Blokátory před obnovením prodeje

- [ ] Zákonný zástupce potvrdí skutečného prodávajícího a právní model prodeje.
- [ ] Doplnit úplné jméno/obchodní firmu, kontaktní adresu, kontaktní údaje a případné IČO/rejstřík.
- [ ] Ověřit právní způsobilost a oprávnění osoby, která bude prodej provozovat.
- [ ] Doplnit skutečné obchodní podmínky: objednávka, uzavření smlouvy, platba, doprava, dodání, reklamace, vady, odstoupení, vrácení peněz a mimosoudní řešení sporů.
- [ ] Dokončit oznámení o ochraně osobních údajů včetně správce, právních titulů, příjemců, přenosů mimo EHP a dob uchování.
- [ ] Ověřit aktuální podmínky a dobu uchování služby FormSubmit a aktualizovat informace pro zákazníky.
- [ ] Dokončit licenční registr obrázků a získat potřebné souhlasy k fotografiím/modelům.
- [ ] Pokud se obnoví AdSense, nejdřív nastavit Googlem certifikovanou CMP s IAB TCF a otestovat blokaci před souhlasem i odmítnutí.
- [ ] Otestovat web na mobilu, klávesnicí a čtečkou obrazovky; ručně zkontrolovat kontrast, formuláře a dynamické dialogy.
- [ ] Po koupi domény změnit canonical, Open Graph, sitemap a DNS až po potvrzení vlastnictví domény.

## Poznámka k věku prodávajícího

Pokud by nezletilá osoba samostatně provozovala obchodní závod nebo obdobnou výdělečnou činnost, český občanský zákoník v § 33 řeší souhlas zákonného zástupce a přivolení soudu. Před obnovením prodeje proto musí právní model potvrdit zákonný zástupce; tento checklist nenahrazuje právní kontrolu.
