# WexShop – Vereinsshop für Mitglieder

Artikel ansehen, bestellen, vor Ort abholen, per Überweisung oder bar bezahlen. Shop-Admins verwalten Artikel, Bestellungen, eine eigene Kasse und Rechnungen.

- Läuft auf GitHub Pages: https://firestorm1902.github.io/wexhainis-shop/
- Gleiches Firebase-Projekt und gleiche Konten wie die anderen Wex-Apps. Ohne Freigabe (Admin-App → Zugriffe) hat niemand Zugriff.
- Shop-Admins vergibt der Super-Admin in der App unter „Verwaltung → Einstellungen“.
- Server: `functions/shop.js` im Repo `wexhainis-strichliste`. Firestore-Regeln: Abschnitt „WexShop“ in `firestore.rules` im Repo `wexhainis-stundentracker`.
