# Browser Snake 🐍

Interaktywna gra "Wąż" działająca w przeglądarce, oparta na manipulacji drzewem DOM i dynamicznym renderowaniu tekstur. Projekt jest ewolucją klasycznej gry, dodającą zaawansowaną logikę wizualną (zakręty, głowa, ogon) zamiast prostych kwadratów.

## 🔗 Demo
*(Tutaj wkleisz link do GitHub Pages, np. https://twoj-login.github.io/snake-js)*

## 🛠 Technologie
* **Frontend:** HTML5, CSS3
* **Logic:** JavaScript (ES6+)
* **Library:** jQuery (użyte do manipulacji DOM i animacji)
* **Assets:** Custom PNG Sprites (tekstury węża)

## 🌟 Główne funkcjonalności
* **Rendering oparty na DOM:** Wąż nie jest rysowany na `<canvas>`, lecz składa się z dynamicznie generowanych elementów `<div>` pozycjonowanych absolutnie.
* **System "Sprite Logic":** Algorytm analizujący historię ruchów (`move history`), aby dobrać odpowiednią grafikę dla każdego segmentu ciała (np. wykrywanie, czy dany segment jest zakrętem, linią prostą czy ogonem).
* **Śledzenie statystyk:** Licznik punktów, długości węża oraz czasu gry w czasie rzeczywistym.
* **Mechanika kolizji:** Wykrywanie zderzeń ze ścianami oraz własnym ogonem.

## 💡 Wyzwania i rozwiązania
Największym wyzwaniem była **logika wizualna zakrętów**.
Standardowy wąż składa się z identycznych kwadratów. Tutaj każdy segment musi "wiedzieć", skąd przyszedł i dokąd zmierza, aby wyświetlić odpowiednią grafikę (np. `rogprawogora.png`).
* **Rozwiązanie:** Zastosowałem tablicę `ruchy`, która przechowuje historię ostatnich wciśniętych klawiszy. Podczas renderowania pętla sprawdza relację między aktualnym a poprzednim ruchem, co pozwala precyzyjnie określić, czy wąż skręca, i podmienić grafikę CSS w locie.

## 🚀 Uruchomienie lokalne

1. Sklonuj repozytorium lub pobierz pliki.
2. Upewnij się, że folder `OBRAZKI` znajduje się w tym samym katalogu co pliki gry.
3. Otwórz plik `gra.html` w dowolnej przeglądarce internetowej.
