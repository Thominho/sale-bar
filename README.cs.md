<div align="center">

<a href="https://github.com/Thominho/sale-bar/blob/main/README.md"><img alt="English" src="https://img.shields.io/badge/English-e2e4df?style=for-the-badge"></a>
<a href="https://github.com/Thominho/sale-bar/blob/main/README.cs.md"><img alt="Čeština" src="https://img.shields.io/badge/%C4%8Ce%C5%A1tina-1c2024?style=for-the-badge"></a>

<img src="https://raw.githubusercontent.com/Thominho/sale-bar/main/assets/showcase-cs.png" alt="Akční lišty pro Black Friday, Vánoce, Velikonoce, Valentýn, Halloween a letní výprodej" width="100%">

# sale-bar

**Sezónní akční lišty pro jakýkoli web.**<br>
Jedna značka ukáže správnou lištu na Black Friday, Vánoce, Velikonoce, Den matek a dalších 37 akcí, vždy ve správné dny a s vlastními SVG obrázky.

[**Živé demo**](https://thominho.github.io/sale-bar/) &nbsp;|&nbsp; [Instalace](#rychlý-start) &nbsp;|&nbsp; [Všechny akce](#akce)

[![Licence MIT](https://img.shields.io/github/license/Thominho/sale-bar?color=1c2024)](https://github.com/Thominho/sale-bar/blob/main/LICENSE)
[![Velikost](https://img.shields.io/github/size/Thominho/sale-bar/dist/sale-bar.js?label=sale-bar.js&color=1c2024)](https://github.com/Thominho/sale-bar/blob/main/dist/sale-bar.js)
[![Bez závislostí](https://img.shields.io/badge/z%C3%A1vislosti-%C5%BE%C3%A1dn%C3%A9-1c2024)](https://github.com/Thominho/sale-bar/blob/main/package.json)
[![jsDelivr](https://data.jsdelivr.com/v1/package/gh/Thominho/sale-bar/badge)](https://www.jsdelivr.com/package/gh/Thominho/sale-bar)
[![Hvězdy na GitHubu](https://img.shields.io/github/stars/Thominho/sale-bar?color=1c2024)](https://github.com/Thominho/sale-bar/stargazers)

</div>

## Co umí

- **41 akcí s daty na každý rok.** Velikonoce, Black Friday, Den matek, masopust i advent se každý rok posouvají. sale-bar si je spočítá sám.
- **`event="auto"` vybere dnešní akci.** Značku vložíte na web jednou a lišta se sama přepíná z novoročního výprodeje na Valentýna, Velikonoce, léto, Halloween, Black Friday a Vánoce. Když se dvě akce překrývají, vyhraje ta kratší, takže Valentýn má přednost před zimním výprodejem.
- **Ručně kreslené SVG ke každé akci:** stromeček a dárky na Vánoce, kraslice a pomlázka na Velikonoce, Mikuláš s čertem a andělem, karafiát ke Dni žen. K tomu jemné efekty: sníh, srdíčka, okvětní lístky, padající listí, konfety, ohňostroj.
- **Funguje na každém webu:** WordPress, Shoptet, Shopify, Winter CMS, Laravel, čisté HTML. Lišta žije ve Shadow DOM, takže ji styly webu nerozbijí a ona nerozbije web.
- **Uvnitř je Tailwind CSS.** Každou lištu lze vyexportovat i jako čisté HTML s třídami Tailwind CSS v4 pro weby, které Tailwind používají.
- **Všechno, co akce potřebuje:** štítek se slevou, slevový kód, který se kliknutím zkopíruje, odpočet v posledních dnech, zavírání, které si lišta pamatuje.
- **Šest podob:** lišta přes celou šířku, tenký textový proužek, běžící text, velký banner do stránky, plovoucí karta a plovoucí pilulka.
- **Na mobilu nezabere moc místa.** Lišta i proužek mají vždy nejvýš dva řádky: nadpis, vedle něj kód, pokud se vejde, a pod tím text. Na telefonu se tlačítko schová a odkazem je celá lišta. Když se obsah ani tak nevejde, ustoupí křížek, a když to nestačí, i obrázek vlevo, takže kód i text ukáže i úzký telefon nebo zvětšené písmo.
- Česky i anglicky, respektuje `prefers-reduced-motion`, ovladatelná klávesnicí, bez závislostí. Zhruba 20 kB po kompresi gzip. Kresby se stahují jen pro akci, která se zrovna ukazuje, další 1–2 kB.

## Rychlý start

Jednou přidejte skript a lištu vložte tam, kde se má zobrazit, obvykle hned za `<body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/Thominho/sale-bar@0.4.3/dist/sale-bar.js" defer></script>

<sale-bar event="auto" href="/akce"></sale-bar>
```

A je hotovo. 27. listopadu návštěvníci uvidí Black Friday, 20. prosince Vánoce, v den bez akce zůstane lišta skrytá.

Jen jedna akce s vlastní nabídkou:

```html
<sale-bar event="black-friday" discount="50" code="BF50" href="/akce"></sale-bar>
```

Jako ES modul:

```js
import SaleBar from 'https://cdn.jsdelivr.net/gh/Thominho/sale-bar@0.4.3/dist/sale-bar.esm.js';
```

Všechny možnosti si vyzkoušíte v [konfigurátoru na demo stránce](https://thominho.github.io/sale-bar/#configure).

### Soubory na vlastním serveru

Kresby každé akce jsou v samostatném souboru v `dist/art/` a stahují se, až když se daná akce ukazuje. Zkopírujte celou složku `dist/`, aby `art/` zůstala vedle `sale-bar.js`. Pokud musí kresby ležet jinde, řekněte liště kde:

```js
SaleBar.configure({ artBase: '/assets/sale-bar/' });   // načte /assets/sale-bar/art/<akce>.js
```

Když se kresby nenačtou, lišta se ukáže i tak, jen bez obrázků.

## Akce

Data pro rok 2026. V režimu `auto` se akce označené *po zapnutí* zobrazí, jen když je uvedete v atributu `events` nebo jim dáte vlastní nastavení (viz [níže](#vlastní-texty-a-data)). Ruční akce datum nemají: použijte je přes `event="…"`, případně jim nastavte `from` a `until`.

| id | Akce | 2026 | Pravidlo | auto |
| --- | --- | --- | --- | --- |
| `novy-rok` | Novoroční výprodej | 1.–15. 1. | | ano |
| `zimni-vyprodej` | Zimní výprodej | 16. 1. – 28. 2. | do konce února | ano |
| `cinsky-novy-rok` | Čínský nový rok | 10.–20. 2. | týden před lunárním novým rokem až 3 dny po něm (data do roku 2036) | po zapnutí |
| `masopust` | Masopust | 12.–17. 2. | od tučného čtvrtka do masopustního úterý, posouvá se s Velikonocemi | po zapnutí |
| `valentyn` | Valentýn | 1.–14. 2. | | ano |
| `mdz` | Mezinárodní den žen | 1.–8. 3. | | ano |
| `sv-patrik` | Den svatého Patrika | 15.–17. 3. | | po zapnutí |
| `jaro` | Jarní slevy | 20. 3. – 30. 4. | | ano |
| `den-ucitelu` | Den učitelů | 24.–28. 3. | do 28. března, narozenin Komenského | po zapnutí |
| `velikonoce` | Velikonoce | 26. 3. – 6. 4. | 10 dní před Velikonoční nedělí až do pondělí | ano |
| `april` | Apríl | 1. 4. | odpočet do půlnoci | po zapnutí |
| `den-zeme` | Den Země | 18.–22. 4. | | po zapnutí |
| `carodejnice` | Pálení čarodějnic | 24.–30. 4. | | po zapnutí |
| `den-matek` | Den matek | 3.–10. 5. | týden před druhou květnovou nedělí | ano |
| `den-deti` | Den dětí | 25. 5. – 1. 6. | | ano |
| `den-otcu` | Den otců | 14.–21. 6. | týden před třetí červnovou nedělí | ano |
| `leto` | Letní výprodej | 21. 6. – 15. 8. | | ano |
| `den-piva` | Mezinárodní den piva | 1.–7. 8. | týden do 1. srpnového pátku | po zapnutí |
| `skola` | Zpátky do školy | 16. 8. – 7. 9. | | ano |
| `podzim` | Podzimní slevy | 22. 9. – 25. 10. | | ano |
| `den-zvirat` | Světový den zvířat | 28. 9. – 4. 10. | | po zapnutí |
| `halloween` | Halloween | 24.–31. 10. | | ano |
| `singles-day` | Den nezadaných 11. 11. | 8.–11. 11. | | ano |
| `svaty-martin` | Svatý Martin | 8.–11. 11. | | po zapnutí |
| `black-friday` | Black Friday | 20.–29. 11. | týden před Black Friday až do neděle | ano |
| `cyber-monday` | Cyber Monday | 30. 11. | pondělí po Black Friday | ano |
| `giving-tuesday` | Giving Tuesday | 1. 12. | úterý po Cyber Monday | po zapnutí |
| `advent` | Advent | 29. 11. – 23. 12. | od 1. adventní neděle, svíčky přibývají po týdnech | po zapnutí |
| `mikulas` | Mikuláš | 3.–6. 12. | | ano |
| `doruceni-do-vanoc` | Doručení do Vánoc | 1.–18. 12. | poslední den objednávek nastavte přes `until` | po zapnutí |
| `vanoce` | Vánoce | 1.–24. 12. | | ano |
| `povanocni` | Povánoční výprodej | 26.–30. 12. | | ano |
| `silvestr` | Silvestr | 31. 12. | odpočet do půlnoci | ano |
| `vyprodej` | Výprodej | kdykoli | | ručně |
| `doprava-zdarma` | Doprava zdarma | kdykoli | | ručně |
| `flash-sale` | Bleskový výprodej | kdykoli | s `until` ukazuje odpočet | ručně |
| `vyroci` | Narozeniny obchodu | kdykoli | | ručně |
| `novinky` | Novinky | kdykoli | | ručně |
| `darkove-poukazy` | Dárkové poukazy | kdykoli | | ručně |
| `otevreni` | Otevření prodejny | kdykoli | | ručně |
| `soutez` | Soutěž | kdykoli | | ručně |

## Atributy

| Atribut | Co dělá | Výchozí |
| --- | --- | --- |
| `event` | `auto` nebo id akce z tabulky | `auto` |
| `events` | id akcí povolených v režimu `auto`, oddělená čárkou, např. `black-friday,vanoce,doruceni-do-vanoc` | všechny automatické akce |
| `href` | odkaz tlačítka. Bez něj se tlačítko nezobrazí. | |
| `heading` | vlastní nadpis | nadpis akce |
| `text` | vlastní text. `{end}` se nahradí datem konce. | text akce |
| `cta` | text tlačítka | „Zobrazit nabídku“ |
| `discount` | `30` ukáže **−30 %**, jiný text se ukáže tak, jak je (`až 50 %`) | |
| `code` | slevový kód. Kliknutím se zkopíruje. | |
| `from`, `until` | vlastní data: `2026-11-20`, `11-20` (každý rok), `2026-11-30T23:00` | data akce |
| `countdown` | `auto` ukazuje odpočet posledních 7 dní, `on`, `off` | `auto` |
| `variant` | `bar`, `strip`, `ticker`, `banner`, `card` nebo `pill`, viz [Podoby](#podoby) | `bar` |
| `position` | lišta, proužek, běžící text: `top` (přilepená nahoře) nebo `bottom` (pevně dole). Karta: `bottom-left`, `bottom-right` nebo `inline`. Pilulka: `top`, `bottom-left`, `bottom-right` nebo `inline`. | v toku stránky, karta vlevo dole, pilulka dole uprostřed |
| `lang` | `cs` nebo `en` | podle `<html lang>` |
| `dismissible` | `false` skryje zavírací tlačítko. V liště a proužku ustoupí samo, když se obsah nevejde. | `true` |
| `dismiss-key` | změnou hodnoty lištu znovu ukážete i těm, kdo ji zavřeli | |
| `effects` | `off` vypne sníh, srdíčka a další efekty | zapnuto |
| `date` | předstírá jiný den, pro testování | dnes |

Zavřená lišta zůstane zavřená pro danou akci v daném roce, takže zavřený Black Friday neschová Vánoce.

## Vlastní texty a data

Každé akci dáte vlastní text, kód nebo data pomocí JSON uvnitř značky. Akce, kterou tu nastavíte, se v režimu `auto` zobrazí, i když je jinak „po zapnutí“, a `"disabled": true` akci vypne:

```html
<sale-bar event="auto" href="/akce">
  <script type="application/json">
  {
    "black-friday": { "discount": "50", "code": "BF50", "from": "11-13" },
    "vanoce": { "heading": "Vánoce u nás v obchodě", "href": "/vanoce" },
    "doruceni-do-vanoc": { "until": "12-18" },
    "halloween": { "disabled": true }
  }
  </script>
</sale-bar>
```

Totéž v JavaScriptu, pro všechny lišty na stránce:

```js
SaleBar.configure({
  events: {
    'black-friday': { discount: '50', code: 'BF50' },
    vanoce: { colors: { bg: '#0b3d2e', accent: '#c8102e' } },
  },
});
```

## Podoby

<img src="https://raw.githubusercontent.com/Thominho/sale-bar/main/assets/looks-cs.png" alt="Šest podob: lišta, proužek, běžící text, banner, karta a pilulka" width="100%">

| `variant` | Co to je | Kam se hodí |
| --- | --- | --- |
| `bar` | Lišta přes celou šířku s obrázky po stranách. Výchozí podoba. | nahoru na stránku |
| `strip` | Jeden tenký řádek textu bez obrázků. Pro weby, které chtějí zůstat tiché. | nahoru na stránku |
| `ticker` | Text běží přes obrazovku a pod myší se zastaví. Při omezení pohybu stojí. | nahoru na stránku |
| `banner` | Velký banner se scénou na úvodní stránku nebo do kategorie. V úzkém sloupci se poskládá pod sebe. | kamkoli do obsahu |
| `card` | Plovoucí karta s větší scénou. | do rohu obrazovky |
| `pill` | Malá plovoucí pilulka s ikonou, textem a tlačítkem. | dolů doprostřed obrazovky |

```html
<sale-bar event="auto" variant="ticker" href="/akce" position="top"></sale-bar>
<sale-bar event="auto" variant="banner" href="/akce"></sale-bar>
<sale-bar event="auto" variant="card" position="bottom-right" href="/akce"></sale-bar>
```

Karta a pilulka plavou nad stránkou. S `position="inline"` je vložíte do vlastního rozvržení. Banner se řídí šířkou svého rodiče, takže funguje i v postranním sloupci. Zaoblení rohů nastavíte přes `--sale-bar-radius`.

## Čisté HTML pro weby s Tailwindem

Pokud je váš web postavený na Tailwind CSS v4, můžete se obejít bez skriptu a vložit čisté HTML. Zkopírujte ho z [demo stránky](https://thominho.github.io/sale-bar/#gallery), nebo ho vygenerujte:

```js
const html = await SaleBar.toHTML({ event: 'vanoce', discount: '20', href: '/akce' });
```

Čisté HTML nemá odpočet, zavírací tlačítko ani automatická data, ta potřebují skript.

## JavaScript

```js
SaleBar.active(new Date('2026-11-27'));   // [{ id: 'black-friday', start, end }]
SaleBar.calendar(2027);                    // všechny akce s daty v roce 2027
SaleBar.events;                            // definice: názvy, texty, barvy
await SaleBar.icon('velikonoce');          // ikona akce jako <svg>
await SaleBar.loadArt(['vanoce']);         // načíst kresby předem

document.addEventListener('sale-bar:click', (e) => {
  // e.detail = { event: 'black-friday', href: '…' }
});
```

Události: `sale-bar:show`, `sale-bar:click`, `sale-bar:copy`, `sale-bar:close`. Probublávají, takže je jedním posluchačem pošlete do analytiky.

## Vyzkoušení jiného dne

Přidejte k libovolné adrese svého webu `?sale-bar-date=2026-11-27` a uvidíte, jak bude lišta ten den vypadat. Návštěvníkům se nic nezmění.

## Vzhled

```css
sale-bar {
  --sale-bar-max-width: 1140px;   /* šířka obsahu jako na vašem webu */
  --sale-bar-font: "Inter", sans-serif;   /* jinak lišta přebírá písmo webu */
}
sale-bar::part(bar) { border-bottom: 1px solid rgb(0 0 0 / .1); }
sale-bar::part(banner) { box-shadow: 0 1px 0 rgb(0 0 0 / .08); }
```

Aby stránka při načítání skriptu neposkočila, vyhraďte místo: `sale-bar:not(:defined) { display: block; min-height: 56px; }`.

## Podporované prohlížeče

Aktuální Chrome, Edge, Firefox a Safari (Safari 16.4+, Chrome 111+, Firefox 128+, stejně jako Tailwind CSS v4).

## Vývoj

```bash
npm install
npm run build    # dist/sale-bar.js, dist/sale-bar.esm.js, dist/art/ a demo v docs/
npm run dev      # sestavení při každé změně
python3 -m http.server 8141 --directory docs   # demo na http://localhost:8141
```

Obrázky ke každé akci jsou malé JavaScriptové soubory v [`src/art/`](https://github.com/Thominho/sale-bar/tree/main/src/art). Kresbu zkontrolujete i bez prohlížeče:

```bash
node scripts/preview-art.mjs --out build/art.png vanoce black-friday
```

Nápady na nové akce, obrázky nebo překlady uvítám v issues i pull requestech.

## Děkuji ⭐

Pokud vám sale-bar ušetří práci, dejte mu prosím **[hvězdu na GitHubu](https://github.com/Thominho/sale-bar)**. Pomůže to dalším lidem projekt najít a mně udělá radost. Děkuji!

## Licence

[MIT](https://github.com/Thominho/sale-bar/blob/main/LICENSE) © Tomáš Motl
