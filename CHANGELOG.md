# Přehled změn
## 1.3.8
- Instituce přejmenovány na Bankovní instituce
- nový číselník Pojišťovací instituce
- sekce Pojištění používá výhradně pojišťovací instituce
- ostatní finanční sekce používají bankovní instituce
- oba číselníky podporují import a export CSV
- doplněna pole Zdroj dat a Datum zdroje
- duplicity pojišťoven se rozpoznávají podle IČO, jinak podle názvu
- zachováno a otestováno Co je nového, kompletní historie a copyright

## 1.3.7
- otestován import 48 institucí CERTIS v62
- ověřeno 45 nových a 3 aktualizované instituce vůči výchozím datům
- zachovány čtyřmístné kódy včetně počátečních nul
- zachována interní ID aktualizovaných institucí
- opraveno zrušení importu, které nyní nezmění data ani v paměti
- zachováno a otestováno Co je nového, kompletní historie a copyright

## 1.3.6
- vedle každého Export CSV je doplněn Import CSV
- import podporuje CSV UTF-8 se středníkem a uvozovkami
- zachovává počáteční nuly bankovních kódů
- kontroluje povinná pole a formát bankovního kódu
- duplicity aktualizuje podle bankCode, code, currency + validFor nebo name
- nové položky dostávají interní UUID
- před uložením se zobrazí souhrn nových a aktualizovaných položek
- zachováno a otestováno Co je nového, kompletní historie a copyright

## 1.3.5
- všechny formuláře sekcí používají hodnoty z odpovídajících číselníků
- záznamy ukládají interní ID typu produktu a instituce
- existující textové vazby jsou při aktualizaci automaticky převedeny na ID
- archivované hodnoty se nenabízejí u nových položek, ale zůstávají dostupné u uložených záznamů
- finanční pravidla se automaticky přebírají z vybraného produktu
- název pole částky se mění podle významu evidované částky
- zachováno a otestováno Co je nového, kompletní historie a copyright

## 1.3.4
- finanční skupina, souhrnná kategorie, strana, význam částky, způsob započítání a povaha produktu jsou řízené výběry
- technické hodnoty byly nahrazeny českými popisy
- kategorie reagují na zvolenou finanční skupinu
- existující finanční produkty jsou automaticky migrovány
- doplněna kontrola nelogických kombinací
- zachováno automatické Co je nového, kompletní historie a copyright
