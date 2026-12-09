# Janam Kundali · जन्म कुंडली

A free Vedic birth chart maker that runs entirely in the browser, in English and Hindi.

Enter a name, date and time of birth (IST) and an Indian city to get:

- North Indian Lagna chart (D1) and Navamsa chart (D9)
- Planet positions with sign, degree, house, nakshatra and pada, plus exalted, debilitated, own-sign, retrograde and combust notes
- Vimshottari mahadashas and the antardashas of the running mahadasha
- Kaal Sarp, Mangal dosha and Sade Sati checks
- Rudraksha suggestions by Lagna lord, running mahadasha and Moon-sign lord
- A birth-time check showing the window in which the Lagna stays the same
- PNG download, and saved charts kept in the browser

## Method

- Lahiri (Chitrapaksha) ayanamsa, whole-sign houses, mean Rahu
- Planet positions from [Astronomy Engine](https://github.com/cosinekitty/astronomy); tested against the Swiss Ephemeris on 40 random births, all within 0.2 arcminutes
- Times are Indian Standard Time (UTC+5:30)

Rudraksha and dosha notes follow traditional jyotish rules; there is no scientific evidence for them.

## Files

- `index.html` – page and styles
- `core.js` – astronomy and jyotish calculations
- `app.js` – interface, charts and PNG export
