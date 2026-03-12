# **App Name**: Pažink skaičius

## Core Features:

- Sudėtingumo Pasirinkimas: Leidžia studentams pasirinkti sudėtingumo lygį (Lengvas, Vidutinis, Sunkus), nustatant užduočių skaičių intervalus.
- Užduočių Generavimas: Generuoja atsitiktinį sveikąjį skaičių nurodytame diapazone, skirtą išskaidyti pirminiais dauginamaisiais.
- Tinkinama Įvesties Klaviatūra: Pateikia UI mygtukus skaičiams (0-9) ir matematinėms operacijoms (*, ^, ⌫), siekiant užtikrinti vienodą naudotojo patirtį visuose įrenginiuose.
- Atsakymų Patvirtinimas: Tikrina, ar pateikta išraiška matematiškai lygi tiksliniam skaičiui ir ar visi pagrindai yra pirminiai skaičiai.
- Realaus Laiko Lyderių Lenta: Naudojant Firestore, rodo gyvai atnaujinamą 10 geriausių studentų reitingą pagal balus dabartinės sesijos metu.
- Žaidimo Kambariai: Leidžia mokytojams kurti žaidimo sesijas su 4 skaitmenų kodu ir studentams prisijungti, kad varžytųsi realiuoju laiku.
- Sesijos Apžvalgos Ekranas: Žaidimo pabaigoje pateikiamas visų bandytų skaičių, studentų pateiktų atsakymų ir teisingos pirminės faktorizacijos sąrašas.

## Style Guidelines:

- Pagrindinė spalva: sodri violetinė-mėlyna (#6666CC), atspindinti intelektualinį iššūkį ir susikaupimą. Naudojama mygtukams, pabrėžiamoms nuorodoms.
- Fono spalva: tamsiai mėlyna-pilka (#26262E), kuri padeda sumažinti akių nuovargį ir pabrėžia akcentus tamsioje schemoje.
- Akcento spalva: ryški žydra (#8CDEFF), skirta pritraukti dėmesį į interaktyvius elementus, sėkmės pranešimus ir pabrėžimus.
- Antraštėms ir teksto kūnui rekomenduojamas 'Inter' (sans-serif) šriftas dėl jo modernaus, objektyvaus stiliaus ir puikaus skaitomumo mobiliuosiuose įrenginiuose.
- Naudoti minimalistines, technines linijines piktogramas, kurios dera su matematinio tikslumo ir skaitmeninės konkurencijos tema (pvz., už *, ^ ir ⌫ operacijas, apdovanojimus).
- Visiškai optimizuotas vertikaliai išmaniojo telefono ekrano orientacijai, užtikrinant, kad visi elementai tilptų be slinkties ir būtų lengvai pasiekiami. Mobilaus naudojimo patirtis yra pagrindinis prioritetas.
- Subtilios vizualinės animacijos apimant greitą atsakymų patvirtinimą (žalia / raudona blyksniai), sklandų puslapių perėjimą ir interaktyvių elementų paryškinimą.