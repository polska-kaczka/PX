# Walkthrough: Bezpośrednie Odtwarzanie Wideo MP4 w Tle Hero

Usunięto wszelkie pliki i atrybuty posterów (`.webp`) z sekcji Hero, zastępując je bezpośrednim odtwarzaniem pliku `.mp4`:

---

## 1. Wyeliminowanie Posterów
- Całkowicie usunięto atrybut `poster` z elementu wideo w sekcji `#top`.
- Wideo korzysta wyłącznie z natywnego strumienia pliku `content/px-logo-animated.mp4` z atrybutami `autoplay muted loop playsinline preload="auto"`.

---

## 2. Płynne Odtwarzanie w JS
- W [scripts/animations.js](file:///c:/Users/sujko/Desktop/Px/PX%20build%20%E2%80%94%20kopia/scripts/animations.js) wymuszono bezpośrednie właściwości DOM (`muted = true`, `defaultMuted = true`, `playsInline = true`, `loop = true`) oraz natychmiastowe wywołanie `play()`.
- Usunięto sztuczne pauzowanie, gwarantując ciągłe odtwarzanie animacji MP4 w tle.
