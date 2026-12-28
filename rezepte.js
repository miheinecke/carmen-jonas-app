// ============================================================
// Rezepte zum Vorkochen. Jedes Rezept ist auf Swissmilk, Fooby oder Migusto
// nachgeschlagen (Dezember 2026) und braucht dort höchstens 20 Minuten aktive Arbeit.
// Die Kochschritte stehen auf der verlinkten Seite.
//
// p      = Portionen, für die die Mengen gelten
// aktiv  = Arbeit in Minuten, total = bis es fertig ist (beides laut Rezeptseite)
// tipp   = unsere Anpassung oder was beim Vorbereiten wichtig ist
// z      = [Menge, Einheit, Zutat, Kategorie der Einkaufsliste]
// ============================================================
'use strict';

const REZEPTE = {
    // Zmittag 1: Tempeh
    tempeh: [
        { id: 'tempeh-ribs', name: 'Sticky Tempeh mit Vollreis und Broccoli', aktiv: 20, total: 28, p: 4,
          link: 'https://fooby.ch/de/rezepte/28096/sticky-tempeh-ribs',
          tipp: 'Den Tempeh in der Bratpfanne statt auf dem Grill braten. Reis und Broccoli kochen nebenbei und stehen nicht im Rezept.',
          z: [[400,'g','Tempeh','Sonstiges'],[1,'dl','Sojasauce','Sonstiges'],[3,'EL','Tomatenpüree','Sonstiges'],[4,'EL','Ketchup','Sonstiges'],[2,'EL','Maizena','Sonstiges'],[1,'Stk','Knoblauchzehe','Gemüse'],[240,'g','Vollreis','Sonstiges'],[800,'g','Broccoli','Gemüse']] },
        { id: 'tempeh-bbq', name: 'BBQ-Tempeh im Salatblatt', aktiv: 20, total: 20, p: 4,
          link: 'https://migusto.migros.ch/de/rezepte/bbq-tempeh-wrap',
          tipp: 'Tempeh in der Sauce vorkochen, die Salatblätter erst beim Essen füllen. Dazu passt Vollkornbrot.',
          z: [[250,'g','Tempeh','Sonstiges'],[1,'Stk','rote Zwiebel','Gemüse'],[2,'Stk','Knoblauchzehe','Gemüse'],[1,'dl','Cola','Getränke'],[1,'EL','Ketchup','Sonstiges'],[8,'Stk','grosse Kopfsalatblätter','Gemüse'],[4,'Scheiben','Vollkornbrot','Brot & Gebäck']] },
        { id: 'tempeh-kuerbis', name: 'Kürbis-Curry mit Tempeh und Kichererbsen', aktiv: 15, total: 30, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM200212_37_a/kuerbis-curry/',
          tipp: 'Im Rezept steht Paneer. Nimm dafür Tempeh und brate ihn vorher in Würfeln an.',
          z: [[400,'g','Tempeh','Sonstiges'],[600,'g','Kürbis','Gemüse'],[300,'g','Spinat','Gemüse'],[240,'g','Kichererbsen (Dose, abgetropft)','Sonstiges'],[4,'EL','Tomatenpüree','Sonstiges'],[1,'Stk','Zwiebel','Gemüse'],[2,'Stk','Knoblauchzehe','Gemüse']] },
        { id: 'tempeh-chili', name: 'Schnelles Chili mit Tempeh', aktiv: 20, total: 20, p: 4,
          link: 'https://fooby.ch/de/rezepte/9062/chili-sin-carne',
          tipp: 'Im Rezept steht vegetarisches Hack. Nimm dafür Tempeh und zerbrösle ihn.',
          z: [[230,'g','Tempeh','Sonstiges'],[400,'g','Kidneybohnen (Dose)','Sonstiges'],[280,'g','Mais (Dose)','Sonstiges'],[2,'Stk','Tomaten','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[1,'Stk','Knoblauchzehe','Gemüse'],[1,'Stk','rote Chilischote','Gemüse']] }
    ],
    // Zmittag 2: Linsen
    linsen: [
        { id: 'linsen-bolognese', name: 'Linsen-Bolognese mit Vollkornpasta', aktiv: 15, total: 30, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/SM2022_DIVE_106/schnelle-linsen-bolognese/',
          tipp: 'Nur die Sauce einfrieren und die Pasta frisch kochen.',
          z: [[230,'g','rote Linsen','Sonstiges'],[400,'g','Pelati','Sonstiges'],[200,'g','Rüebli','Gemüse'],[150,'g','Knollensellerie','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[1,'Stk','Knoblauchzehe','Gemüse'],[2,'EL','Tomatenpüree','Sonstiges'],[400,'g','Vollkornpasta','Sonstiges'],[60,'g','Sbrinz','Milchprodukte']] },
        { id: 'linsen-eintopf', name: 'Linseneintopf mit Gemüse', aktiv: 15, total: 45, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM201211_20/linseneintopf-mit-gemuese-one-pot/',
          tipp: 'Joghurt und Schnittlauch erst beim Essen dazugeben.',
          z: [[250,'g','grüne Linsen','Sonstiges'],[3,'Stk','Rüebli','Gemüse'],[0.5,'Stk','Knollensellerie','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[1,'Bund','Schnittlauch','Gemüse'],[100,'g','Naturejoghurt','Milchprodukte']] },
        { id: 'linsen-curry', name: 'Linsen-Curry mit Rüebli', aktiv: 15, total: 30, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/SM2023_DIVE_115/linsen-curry/',
          tipp: 'Mit Zitronensaft und Joghurt erst beim Essen abschmecken.',
          z: [[200,'g','rote Linsen','Sonstiges'],[400,'g','Rüebli','Gemüse'],[3,'Stk','Zwiebel','Gemüse'],[1,'Stk','Knoblauchzehe','Gemüse'],[2,'EL','Ingwer','Gemüse'],[5,'dl','Milch','Milchprodukte'],[50,'g','Kokosflocken','Sonstiges'],[1,'Stk','Zitrone','Früchte'],[180,'g','Naturejoghurt','Milchprodukte']] },
        { id: 'linsen-dal', name: 'Indisches Linsendal mit Vollreis', aktiv: 15, total: 45, p: 4,
          link: 'https://migusto.migros.ch/de/rezepte/linsen-dal',
          tipp: 'Reis kocht nebenbei und steht nicht im Rezept.',
          z: [[250,'g','rote Linsen','Sonstiges'],[400,'g','gehackte Tomaten (Dose)','Sonstiges'],[1,'Stk','Zwiebel','Gemüse'],[3,'Stk','Knoblauchzehe','Gemüse'],[1,'Stk','rote Chilischote','Gemüse'],[1,'Bund','Koriander','Gemüse'],[240,'g','Vollreis','Sonstiges']] }
    ],
    // Zmittag 3: Kichererbsen und Bohnen
    huelsen: [
        { id: 'kichererbsen-curry', name: 'Gemüsecurry mit Kichererbsen', aktiv: 20, total: 45, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/SM2019_SUKA_14/gemuesecurry/',
          tipp: 'Nimm Süsskartoffeln statt Kartoffeln, sie bleiben nach dem Auftauen besser.',
          z: [[300,'g','Kichererbsen (Dose, abgetropft)','Sonstiges'],[600,'g','Saisongemüse (Rüebli, Kürbis, Lauch)','Gemüse'],[400,'g','Süsskartoffeln','Gemüse'],[2,'Stk','Zwiebel','Gemüse'],[20,'g','Ingwer','Gemüse'],[2.5,'dl','Rahm','Milchprodukte'],[3,'EL','Currypaste','Sonstiges'],[30,'g','Cashewkerne','Sonstiges']] },
        { id: 'chili-bohnen', name: 'Chili sin carne mit Bulgur', aktiv: 20, total: 50, p: 4,
          link: 'https://migusto.migros.ch/de/rezepte/chili-sin-carne',
          tipp: 'Schmeckt am zweiten Tag noch besser.',
          z: [[310,'g','Kidneybohnen (Dose, abgetropft)','Sonstiges'],[250,'g','Borlottibohnen (Dose, abgetropft)','Sonstiges'],[400,'g','gehackte Tomaten (Dose)','Sonstiges'],[200,'g','Peperoni','Gemüse'],[140,'g','Rüebli','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[2,'Stk','Knoblauchzehe','Gemüse'],[1,'Stk','rote Chilischote','Gemüse'],[50,'g','Bulgur','Sonstiges'],[30,'g','dunkle Schokolade','Sonstiges'],[2,'EL','Tomatenpüree','Sonstiges'],[1,'Bund','Peterli','Gemüse']] },
        { id: 'chili-blech', name: 'Vegi-Chili vom Blech mit Polenta', aktiv: 10, total: 30, p: 4,
          link: 'https://migusto.migros.ch/de/rezepte/vegi-chili-vom-blech',
          tipp: 'Die Avocado frisch dazu schneiden, nicht einfrieren.',
          z: [[620,'g','Kidneybohnen (Dose, abgetropft)','Sonstiges'],[285,'g','Mais (Dose, abgetropft)','Sonstiges'],[700,'g','Tomatensauce','Sonstiges'],[500,'g','fertige Polenta','Sonstiges'],[140,'g','Reibkäse','Milchprodukte'],[1,'Stk','Avocado','Gemüse']] },
        { id: 'bohnen-spinat', name: 'Bohnen-Spinat-Pfanne', aktiv: 20, total: 20, p: 4,
          link: 'https://fooby.ch/de/rezepte/27459/bohnen-spinat-pfanne',
          tipp: 'Dazu passt Vollkornbrot.',
          z: [[435,'g','schwarze Bohnen (Dose)','Sonstiges'],[800,'g','gehackte Tomaten (Dose)','Sonstiges'],[200,'g','Spinat','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[2,'EL','Tomatenpüree','Sonstiges'],[3,'EL','Misopaste','Sonstiges'],[20,'g','Ingwer','Gemüse'],[4,'Scheiben','Vollkornbrot','Brot & Gebäck']] }
    ],
    // Znacht: sättigender Salat, hält bis Mittwoch im Kühlschrank
    salat: [
        { id: 'salat-linsen', name: 'Linsensalat mit Hüttenkäse', aktiv: 10, total: 35, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM201606_62/linsensalat/',
          tipp: 'Cottage Cheese separat mitnehmen.',
          z: [[250,'g','Belugalinsen','Sonstiges'],[0.5,'Stk','Gurke','Gemüse'],[2,'Stk','Tomaten','Gemüse'],[1,'Stk','Bundzwiebel','Gemüse'],[0.5,'Bund','Peterli','Gemüse'],[200,'g','Cottage Cheese','Milchprodukte']] },
        { id: 'salat-kefen', name: 'Kichererbsensalat mit Kefen', aktiv: 20, total: 20, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM201506_69_A/kichererbsensalat/',
          tipp: 'Cottage Cheese separat mitnehmen.',
          z: [[450,'g','Kichererbsen (Dose)','Sonstiges'],[500,'g','Kefen','Gemüse'],[300,'g','Cherrytomaten','Gemüse'],[200,'g','Cottage Cheese','Milchprodukte']] },
        { id: 'salat-feta', name: 'Kichererbsen-Salat mit Feta', aktiv: 5, total: 5, p: 1,
          link: 'https://migusto.migros.ch/de/rezepte/kichererbsen-salat',
          tipp: 'Die Sauce erst beim Essen dazugeben.',
          z: [[245,'g','Kichererbsen (Dose, abgetropft)','Sonstiges'],[60,'g','Snack-Gurken','Gemüse'],[100,'g','Cherrytomaten','Gemüse'],[40,'g','Feta','Milchprodukte']] }
    ],
    // Znacht: bittere Blätter mit Früchten. Am Sonntag nur rüsten, frisch mischen.
    bitter: [
        { id: 'bitter-chicoree', name: 'Chicorée-Orangen-Salat', aktiv: 15, total: 15, p: 2,
          link: 'https://fooby.ch/de/rezepte/25547/chicoree-orangensalat',
          z: [[250,'g','roter Chicorée','Gemüse'],[2,'Stk','Orange','Früchte'],[40,'g','Haselnüsse','Sonstiges'],[4,'Zweige','Thymian','Gemüse']] },
        { id: 'bitter-herbst', name: 'Chicorée mit Randen und Orange', aktiv: 10, total: 10, p: 2,
          link: 'https://fooby.ch/de/rezepte/13782/bunter-herbstsalat',
          z: [[240,'g','Chicorée','Gemüse'],[400,'g','Randen (gekocht)','Gemüse'],[1,'Stk','Orange','Früchte'],[50,'g','Pekannüsse','Sonstiges']] },
        { id: 'bitter-cicorino', name: 'Cicorino-Apfel-Salat', aktiv: 20, total: 20, p: 2,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM200512_37/cicorino-apfel-salat/',
          z: [[1,'Stk','Cicorino rosso','Gemüse'],[1,'Stk','Apfel','Früchte'],[75,'g','Winzerkäse','Milchprodukte'],[20,'g','Baumnüsse','Sonstiges'],[2,'EL','Apfelsaft','Getränke']] },
        { id: 'bitter-radicchio', name: 'Radicchio mit Birne und Blauschimmelkäse', aktiv: 20, total: 20, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM200712_62/garnierter-radicchio-salat/',
          z: [[400,'g','Radicchio','Gemüse'],[3,'Stk','Birne','Früchte'],[150,'g','Schweizer Blauschimmelkäse','Milchprodukte']] },
        { id: 'bitter-zuckerhut', name: 'Zuckerhut mit Apfel und Randen', aktiv: 20, total: 20, p: 4,
          link: 'https://fooby.ch/de/rezepte/19355/zuckerhutsalat-mit-cashew-lime-dressing',
          z: [[1,'Stk','Zuckerhut','Gemüse'],[2,'Stk','Apfel','Früchte'],[300,'g','Randen (roh)','Gemüse'],[200,'g','Vollkornbrot','Brot & Gebäck'],[1,'dl','Cashew-Lime-Dressing','Sonstiges']] },
        { id: 'bitter-nuessli', name: 'Nüsslisalat mit Randen und Apfel', aktiv: 15, total: 15, p: 4,
          link: 'https://migusto.migros.ch/de/rezepte/nuesslisalat-mit-randen-und-apfel/18737678',
          z: [[260,'g','Nüsslisalat','Gemüse'],[200,'g','Randen (gekocht)','Gemüse'],[2,'Stk','Apfel','Früchte'],[30,'g','Sprossen','Gemüse']] }
    ],
    // Znacht: Suppe oder Dal, wird eingefroren
    suppe: [
        { id: 'suppe-kuerbis', name: 'Kürbissuppe', aktiv: 20, total: 40, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM201010_45/kuerbissuppe/',
          tipp: 'Crème fraîche und Kürbiskerne erst beim Essen dazugeben.',
          z: [[500,'g','Kürbis','Gemüse'],[1,'Stk','Rüebli','Gemüse'],[1,'Stk','Kartoffel','Gemüse'],[1,'Stk','Zwiebel','Gemüse'],[100,'g','Crème fraîche','Milchprodukte'],[20,'g','Kürbiskerne','Sonstiges']] },
        { id: 'suppe-lauch', name: 'Lauchsuppe', aktiv: 10, total: 25, p: 4,
          link: 'https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/LM200403_56/lauchsuppe/',
          tipp: 'Nach dem Auftauen nochmals kurz pürieren. Dazu passt Vollkornbrot.',
          z: [[150,'g','Lauch','Gemüse'],[250,'g','mehlige Kartoffeln','Gemüse'],[100,'g','Crème fraîche','Milchprodukte'],[4,'Scheiben','Vollkornbrot','Brot & Gebäck']] },
        { id: 'suppe-dal', name: 'Schnelles Dal mit gelben Linsen', aktiv: 20, total: 20, p: 2,
          link: 'https://fooby.ch/de/rezepte/14562/linsen-dal',
          tipp: 'Joghurt erst beim Essen dazugeben.',
          z: [[150,'g','gelbe Linsen','Sonstiges'],[400,'g','gehackte Tomaten (Dose)','Sonstiges'],[4,'EL','Naturejoghurt','Milchprodukte']] }
    ]
};
