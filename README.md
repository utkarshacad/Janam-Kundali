# Janam Kundali · जन्म कुंडली

A free Vedic birth chart maker that runs entirely in the browser. The हिं button switches every word on the page, including all readings and predictions, to Hindi.

Enter a name, date and time of birth (IST) and an Indian city to get:

- North Indian Lagna chart (D1) and Navamsa chart (D9)
- Planet positions with sign, degree, house, nakshatra and pada, plus exalted, debilitated, own-sign, retrograde and combust notes
- Vimshottari mahadashas and the antardashas of the running mahadasha
- Kaal Sarp, Mangal dosha and Sade Sati checks
- Rudraksha suggestions by Lagna lord, running mahadasha and Moon-sign lord
- A birth-time check showing the window in which the Lagna stays the same
- Chandra kundali (Moon chart) and all 16 Shodashvarga divisional charts (D2 to D60), with what each one shows, one-tap tabs and a written reading for each (Lagna lord, key houses, significators, strong, weak and vargottama planets)
- 27 classical yogas checked, each explained (Gaja Kesari, Panch Mahapurusha, Raj, Dhana, Vipreet, Neecha Bhanga and more)
- Birth Panchang: vaar (from sunrise), paksha, tithi, nakshatra, yoga, karana
- Name letter (naam akshar) from the nakshatra pada
- Gemstone suggestions for the Lagna, 5th and 9th lords
- Kundali Milan: Ashtakoot Gun Milan out of 36 with Nadi, Bhakoot and Mangal checks, opened from the marriage (D9) chart
- Birth-time slider (±90 minutes) to see what changes if the time is uncertain
- PNG download, Print / Save as PDF, WhatsApp share and copyable links that reopen a chart
- Saved charts kept in the browser

- Predictions: a reading for every mahadasha and antardasha, "Your life right now", and Career, Marriage and Money readings with the periods that matter most
- Transits (gochar) laid over the birth chart, with classical results from the Moon and Lagna and the date each planet moves on
- Ashtakavarga: Sarvashtakavarga by house and each planet's Bhinnashtakavarga

## Method

- Lahiri (Chitrapaksha) ayanamsa, whole-sign houses, mean Rahu
- Planet positions from [Astronomy Engine](https://github.com/cosinekitty/astronomy); tested against the Swiss Ephemeris on 40 random births, all within 0.2 arcminutes
- Times are Indian Standard Time (UTC+5:30)

Rudraksha and dosha notes follow traditional jyotish rules; there is no scientific evidence for them.

## Files

- `index.html` – page and styles
- `core.js` – astronomy and jyotish calculations
- `data.js` – names, tables and explanations
- `predict.js` – Ashtakavarga and the prediction engine
- `app.js` – interface, charts and PNG export
