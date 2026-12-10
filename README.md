<div align="center">

<a href="https://github.com/Thominho/sale-bar/blob/main/README.md"><img alt="English" src="https://img.shields.io/badge/English-1c2024?style=for-the-badge"></a>
<a href="https://github.com/Thominho/sale-bar/blob/main/README.cs.md"><img alt="Čeština" src="https://img.shields.io/badge/%C4%8Ce%C5%A1tina-e2e4df?style=for-the-badge"></a>

<img src="https://raw.githubusercontent.com/Thominho/sale-bar/main/assets/showcase.png" alt="Sale bars for Black Friday, Christmas, Easter, Valentine's Day, Halloween and the summer sale" width="100%">

# sale-bar

**Seasonal sale bars for any website.**<br>
One tag shows the right bar for Black Friday, Christmas, Easter, Mother's Day and 37 more events, on the right dates, each with its own SVG art.

[**Live demo**](https://thominho.github.io/sale-bar/) &nbsp;|&nbsp; [Install](#quick-start) &nbsp;|&nbsp; [All events](#events)

[![MIT licence](https://img.shields.io/github/license/Thominho/sale-bar?color=1c2024)](https://github.com/Thominho/sale-bar/blob/main/LICENSE)
[![File size](https://img.shields.io/github/size/Thominho/sale-bar/dist/sale-bar.js?label=sale-bar.js&color=1c2024)](https://github.com/Thominho/sale-bar/blob/main/dist/sale-bar.js)
[![No dependencies](https://img.shields.io/badge/dependencies-none-1c2024)](https://github.com/Thominho/sale-bar/blob/main/package.json)
[![jsDelivr](https://data.jsdelivr.com/v1/package/gh/Thominho/sale-bar/badge)](https://www.jsdelivr.com/package/gh/Thominho/sale-bar)
[![GitHub stars](https://img.shields.io/github/stars/Thominho/sale-bar?color=1c2024)](https://github.com/Thominho/sale-bar/stargazers)

</div>

## Features

- **41 events, dates for every year.** Easter, Black Friday, Mother's Day, Shrovetide and Advent move every year. sale-bar calculates them, you don't have to.
- **`event="auto"` picks today's event.** Put the tag on your site once and it switches from the New Year sale to Valentine's Day, Easter, summer, Halloween, Black Friday and Christmas by itself. When two events overlap, the shorter one wins, so Valentine's Day beats the winter sale.
- **Hand-made SVG art for each event:** a tree and presents for Christmas, painted eggs and a willow whip for Easter, a carved pumpkin for Halloween. Light effects to match: snow, hearts, petals, falling leaves, confetti, fireworks.
- **Works on any website:** WordPress, Shopify, Winter CMS, Laravel, plain HTML. The bar lives in Shadow DOM, so your CSS can't break it and its CSS can't break your site.
- **Tailwind CSS inside.** Every bar can also be exported as plain HTML with Tailwind CSS v4 classes for sites that use Tailwind.
- **Everything a sale needs:** discount badge, coupon code that copies on click, countdown for the last days, a close button that remembers.
- **Six looks:** a full-width bar, a thin text strip, a scrolling ticker, a big banner for your page, a floating card and a floating pill.
- **Short on phones.** The bar and the strip never take more than two lines: the title with the code next to it when it fits, and the text below. On a phone the button is hidden and the whole bar is the link. When the content still doesn't fit, the close button gives way, and if that's not enough, the picture on the left too, so a narrow phone or enlarged text still shows the code and the text.
- Czech and English texts, respects `prefers-reduced-motion`, keyboard friendly, no dependencies. About 20 kB gzipped. The art is loaded only for the event that is shown, 1–2 kB more.

## Quick start

Add the script once and place the bar where it should appear, usually right after `<body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/Thominho/sale-bar@0.4.3/dist/sale-bar.js" defer></script>

<sale-bar event="auto" href="/sale"></sale-bar>
```

That's all. On 27 November your visitors see Black Friday, on 20 December Christmas, on a day with no event the bar stays hidden.

Only one event, with your own offer:

```html
<sale-bar event="black-friday" discount="50" code="BF50" href="/sale"></sale-bar>
```

As an ES module:

```js
import SaleBar from 'https://cdn.jsdelivr.net/gh/Thominho/sale-bar@0.4.3/dist/sale-bar.esm.js';
```

Try every option in the [configurator on the demo page](https://thominho.github.io/sale-bar/#configure).

### Hosting the files yourself

The art for each event is a separate file in `dist/art/`, loaded only when that event is shown. Copy the whole `dist/` folder, so `art/` stays next to `sale-bar.js`. If you have to put the art somewhere else, tell the bar where:

```js
SaleBar.configure({ artBase: '/assets/sale-bar/' });   // loads /assets/sale-bar/art/<event>.js
```

If the art can't be loaded, the bar still shows, only without the drawings.

## Events

Dates for 2026. In `auto` mode the events marked *opt-in* show only when you list them in `events` or give them settings (see [below](#your-texts-and-dates)). Manual events have no date: use them with `event="…"`, or give them `from` and `until`.

| id | Event | 2026 | Rule | auto |
| --- | --- | --- | --- | --- |
| `novy-rok` | New Year sale | 1–15 Jan | | yes |
| `zimni-vyprodej` | Winter sale | 16 Jan – 28 Feb | until the end of February | yes |
| `cinsky-novy-rok` | Lunar New Year | 10–20 Feb | week before Lunar New Year to 3 days after (dates up to 2036) | opt-in |
| `masopust` | Shrovetide carnival | 12–17 Feb | Fat Thursday to Shrove Tuesday, moves with Easter | opt-in |
| `valentyn` | Valentine's Day | 1–14 Feb | | yes |
| `mdz` | International Women's Day | 1–8 Mar | | yes |
| `sv-patrik` | St. Patrick's Day | 15–17 Mar | | opt-in |
| `jaro` | Spring sale | 20 Mar – 30 Apr | | yes |
| `den-ucitelu` | Teachers' Day (Czech) | 24–28 Mar | up to 28 March, Comenius' birthday | opt-in |
| `velikonoce` | Easter | 26 Mar – 6 Apr | 10 days before Easter Sunday to Easter Monday | yes |
| `april` | April Fools' Day | 1 Apr | counts down to midnight | opt-in |
| `den-zeme` | Earth Day | 18–22 Apr | | opt-in |
| `carodejnice` | Walpurgis Night | 24–30 Apr | | opt-in |
| `den-matek` | Mother's Day | 3–10 May | week before the 2nd Sunday of May | yes |
| `den-deti` | Children's Day | 25 May – 1 Jun | | yes |
| `den-otcu` | Father's Day | 14–21 Jun | week before the 3rd Sunday of June | yes |
| `leto` | Summer sale | 21 Jun – 15 Aug | | yes |
| `den-piva` | International Beer Day | 1–7 Aug | week up to the 1st Friday of August | opt-in |
| `skola` | Back to school | 16 Aug – 7 Sep | | yes |
| `podzim` | Autumn sale | 22 Sep – 25 Oct | | yes |
| `den-zvirat` | World Animal Day | 28 Sep – 4 Oct | | opt-in |
| `halloween` | Halloween | 24–31 Oct | | yes |
| `singles-day` | Singles' Day 11.11 | 8–11 Nov | | yes |
| `svaty-martin` | St. Martin's Day | 8–11 Nov | | opt-in |
| `black-friday` | Black Friday | 20–29 Nov | week before Black Friday to the Sunday after | yes |
| `cyber-monday` | Cyber Monday | 30 Nov | Monday after Black Friday | yes |
| `giving-tuesday` | Giving Tuesday | 1 Dec | Tuesday after Cyber Monday | opt-in |
| `advent` | Advent | 29 Nov – 23 Dec | from the 1st Sunday of Advent, candles light up week by week | opt-in |
| `mikulas` | St. Nicholas Day | 3–6 Dec | | yes |
| `doruceni-do-vanoc` | Delivered by Christmas | 1–18 Dec | set your own last order day with `until` | opt-in |
| `vanoce` | Christmas | 1–24 Dec | | yes |
| `povanocni` | After-Christmas sale | 26–30 Dec | | yes |
| `silvestr` | New Year's Eve | 31 Dec | counts down to midnight | yes |
| `vyprodej` | Clearance sale | any time | | manual |
| `doprava-zdarma` | Free shipping | any time | | manual |
| `flash-sale` | Flash sale | any time | shows a countdown when `until` is set | manual |
| `vyroci` | Store birthday | any time | | manual |
| `novinky` | New arrivals | any time | | manual |
| `darkove-poukazy` | Gift cards | any time | | manual |
| `otevreni` | Grand opening | any time | | manual |
| `soutez` | Giveaway | any time | | manual |

The ids are Czech because the project started for Czech shops. `SaleBar.events` lists them all with English names.

## Attributes

| Attribute | What it does | Default |
| --- | --- | --- |
| `event` | `auto` or an event id from the table | `auto` |
| `events` | comma-separated ids allowed in `auto` mode, e.g. `black-friday,vanoce,doruceni-do-vanoc` | all automatic events |
| `href` | link for the button. Without it there is no button. | |
| `heading` | your own heading | the event's heading |
| `text` | your own text. `{end}` is replaced with the end date. | the event's text |
| `cta` | button label | "Zobrazit nabídku" / "Shop now" |
| `discount` | `30` shows **−30 %**, any other text is shown as written (`up to 50%`) | |
| `code` | coupon code. A click copies it. | |
| `from`, `until` | your own dates: `2026-11-20`, `11-20` (every year), `2026-11-30T23:00` | the event's dates |
| `countdown` | `auto` shows it in the last 7 days, `on`, `off` | `auto` |
| `variant` | `bar`, `strip`, `ticker`, `banner`, `card` or `pill`, see [Looks](#looks) | `bar` |
| `position` | bar, strip, ticker: `top` (sticky) or `bottom` (fixed). Card: `bottom-left`, `bottom-right` or `inline`. Pill: `top`, `bottom-left`, `bottom-right` or `inline`. | in the page flow, card bottom-left, pill bottom centre |
| `lang` | `cs` or `en` | taken from `<html lang>` |
| `dismissible` | `false` removes the close button. In the bar and the strip it also gives way by itself when the content doesn't fit. | `true` |
| `dismiss-key` | change the value to show a bar again to people who closed it | |
| `effects` | `off` turns off snow, hearts and other effects | on |
| `date` | pretend it is a different day, for testing | today |

A closed bar stays closed for that event in that year, so closing Black Friday does not hide Christmas.

## Your texts and dates

Give each event its own text, code or dates with JSON inside the tag. An event you configure here is included in `auto` mode even if it is opt-in, and `"disabled": true` removes one:

```html
<sale-bar event="auto" href="/sale">
  <script type="application/json">
  {
    "black-friday": { "discount": "50", "code": "BF50", "from": "11-13" },
    "vanoce": { "heading": "Christmas at our shop", "href": "/christmas" },
    "doruceni-do-vanoc": { "until": "12-18" },
    "halloween": { "disabled": true }
  }
  </script>
</sale-bar>
```

The same with JavaScript, for every bar on the page:

```js
SaleBar.configure({
  lang: 'en',
  events: {
    'black-friday': { discount: '50', code: 'BF50' },
    vanoce: { colors: { bg: '#0b3d2e', accent: '#c8102e' } },
  },
});
```

## Looks

<img src="https://raw.githubusercontent.com/Thominho/sale-bar/main/assets/looks.png" alt="The six looks: bar, strip, ticker, banner, card and pill" width="100%">

| `variant` | What it is | Where it goes |
| --- | --- | --- |
| `bar` | Full-width bar with art on both sides. The default. | top of the page |
| `strip` | One thin line of text, no art. For sites that want to stay quiet. | top of the page |
| `ticker` | The message runs across the screen and stops under the mouse. Static when reduced motion is on. | top of the page |
| `banner` | Big banner with the scene, for the home page or a category. Turns into a stacked layout in narrow columns. | anywhere in your content |
| `card` | Floating card with a bigger scene. | bottom corner of the screen |
| `pill` | Small floating pill with the icon, the text and a button. | bottom centre of the screen |

```html
<sale-bar event="auto" variant="ticker" href="/sale" position="top"></sale-bar>
<sale-bar event="auto" variant="banner" href="/sale"></sale-bar>
<sale-bar event="auto" variant="card" position="bottom-right" href="/sale"></sale-bar>
```

The card and the pill float over the page. Use `position="inline"` to put them in your own layout. The banner follows the width of its container, so it works in a sidebar too. Its corners: `--sale-bar-radius`.

## Plain HTML for Tailwind sites

If your site is built with Tailwind CSS v4 you can skip the script and paste plain HTML. Copy it from the [demo page](https://thominho.github.io/sale-bar/#gallery), or generate it:

```js
const html = await SaleBar.toHTML({ event: 'vanoce', discount: '20', href: '/sale', lang: 'en' });
```

Plain HTML has no countdown, no close button and no automatic dates, because those need the script.

## JavaScript

```js
SaleBar.active(new Date('2026-11-27'));   // [{ id: 'black-friday', start, end }]
SaleBar.calendar(2027);                    // every event with its dates in 2027
SaleBar.events;                            // definitions: names, texts, colours
await SaleBar.icon('velikonoce');          // the event's icon as <svg>
await SaleBar.loadArt(['vanoce']);         // load the art ahead of time

document.addEventListener('sale-bar:click', (e) => {
  // e.detail = { event: 'black-friday', href: '…' }
});
```

Events: `sale-bar:show`, `sale-bar:click`, `sale-bar:copy`, `sale-bar:close`. They bubble, so you can send them to your analytics from one listener.

## Test another day

Add `?sale-bar-date=2026-11-27` to any URL of your site to see what the bar will look like on that day. Nothing changes for your visitors.

## Styling

```css
sale-bar {
  --sale-bar-max-width: 1140px;   /* match your site's container */
  --sale-bar-font: "Inter", sans-serif;   /* the bar uses your site's font by default */
}
sale-bar::part(bar) { border-bottom: 1px solid rgb(0 0 0 / .1); }
sale-bar::part(banner) { box-shadow: 0 1px 0 rgb(0 0 0 / .08); }
```

To avoid a jump while the script loads, reserve the space: `sale-bar:not(:defined) { display: block; min-height: 56px; }`.

## Browser support

Current Chrome, Edge, Firefox and Safari (Safari 16.4+, Chrome 111+, Firefox 128+, the same as Tailwind CSS v4).

## Development

```bash
npm install
npm run build    # dist/sale-bar.js, dist/sale-bar.esm.js, dist/art/ and the demo in docs/
npm run dev      # rebuild on every change
python3 -m http.server 8141 --directory docs   # demo on http://localhost:8141
```

The art for each event is a small JavaScript file in [`src/art/`](https://github.com/Thominho/sale-bar/tree/main/src/art). To check a drawing without a browser:

```bash
node scripts/preview-art.mjs --out build/art.png vanoce black-friday
```

```
src/
  events.js      event definitions: dates, texts, colours, effects
  dates.js       Easter, Black Friday, Advent and other calculations
  art/           SVG art, one file per event, built to dist/art/<event>.js
  render.js      HTML of all six looks (Tailwind classes)
  element.js     the <sale-bar> web component
  styles.css     Tailwind entry for the component's Shadow DOM
docs/            demo page, published on GitHub Pages
```

Ideas for new events, art or translations are welcome as issues and pull requests.

## Thank you ⭐

If sale-bar saves you some work, please **[give it a star on GitHub](https://github.com/Thominho/sale-bar)**. It helps other people find the project, and it makes my day. Thank you!

## Licence

[MIT](https://github.com/Thominho/sale-bar/blob/main/LICENSE) © Tomáš Motl
