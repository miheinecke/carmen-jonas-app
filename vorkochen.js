// ============================================================
// VORKOCHEN: am Sonntag für die ganze Woche kochen.
// Ein Gericht deckt zwei oder drei Mahlzeiten ab. Gespeichert wird pro Woche nur,
// welche Rezepte gewählt sind; Menü, Mengen und Vorratsplan werden daraus berechnet.
// appData.vorkochen[weekKey] = { wahl: {tempeh: id, …}, personen: 1|2, fertig: {platz: true} }
// Braucht keine KI und keinen API-Schlüssel.
// ============================================================
'use strict';

const VK_TAGE = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
// Sechs Plätze pro Woche. ort: tk = ab Mittwoch einfrieren, kalt = bleibt im Kühlschrank, frisch = erst beim Essen mischen
const VK_PLAETZE = [
    { key: 'tempeh',  pool: 'tempeh',  slot: 'zmittag', tage: [0, 2, 6], ort: 'tk' },
    { key: 'linsen',  pool: 'linsen',  slot: 'zmittag', tage: [1, 4],    ort: 'tk' },
    { key: 'huelsen', pool: 'huelsen', slot: 'zmittag', tage: [3, 5],    ort: 'tk' },
    { key: 'suppe',   pool: 'suppe',   slot: 'znacht',  tage: [3, 5],    ort: 'tk' },
    { key: 'salat',   pool: 'salat',   slot: 'znacht',  tage: [0, 2],    ort: 'kalt' },
    { key: 'bitter',  pool: 'bitter',  slot: 'znacht',  tage: [1, 4],    ort: 'frisch' }
];

// Isst nur Carmen, jeden Tag gleich; Mengen pro Tag, unabhängig von «Kochen für». Wird nicht gespeichert, nur angezeigt und eingekauft.
// Ein Esslöffel Cottage Cheese ist mit 20 g gerechnet.
const VK_TAEGLICH = {
    fruehstueck: { name: '3 Eier mit 2 Esslöffeln Cottage Cheese', z: [[3,'Stk','Eier','Milchprodukte'],[40,'g','Cottage Cheese','Milchprodukte']] },
    zvieri:      { name: '1 Frucht mit 20 g Nüssen', z: [[1,'Stk','Früchte für Zvieri','Früchte'],[20,'g','Nüsse','Sonstiges']] }
};

const vkRezept = (pool, id) => REZEPTE[pool].find(r => r.id === id);

function vkPlan(weekKey) {
    const plan = (appData.vorkochen || {})[weekKey];
    // Unbekannte Rezept-IDs (ältere App-Version auf dem anderen Handy) gelten als «kein Plan»
    if (!plan || !plan.wahl || !VK_PLAETZE.every(p => vkRezept(p.pool, plan.wahl[p.key]))) return null;
    return { wahl: plan.wahl, personen: plan.personen === 2 ? 2 : 1, fertig: plan.fertig || {} };
}

// Was der Plan im Menü einträgt: [{ day, slot, name, link }]
function vkMahlzeiten(plan) {
    return VK_PLAETZE.flatMap(p => {
        const r = vkRezept(p.pool, plan.wahl[p.key]);
        return p.tage.map(t => ({ day: VK_TAGE[t], slot: p.slot, name: r.name, link: r.link }));
    });
}

// Trägt den neuen Plan ins Wochenmenü ein. Von Hand geänderte Mahlzeiten bleiben stehen.
// Rückgabe: Anzahl Mahlzeiten, die nicht ersetzt wurden
function vkInsMenu(weekKey, alt, neu) {
    if (!appData.menu[weekKey]) appData.menu[weekKey] = {};
    if (!appData.menuLinks[weekKey]) appData.menuLinks[weekKey] = {};
    const menu = appData.menu[weekKey], links = appData.menuLinks[weekKey];
    const vorher = {};
    if (alt) vkMahlzeiten(alt).forEach(m => { vorher[m.day + m.slot] = m.name; });
    let behalten = 0;
    vkMahlzeiten(neu).forEach(m => {
        const jetzt = ((menu[m.day] || {})[m.slot] || '').trim();
        if (jetzt && jetzt !== vorher[m.day + m.slot] && jetzt !== m.name) { behalten++; return; }
        if (!menu[m.day]) menu[m.day] = {};
        if (!links[m.day]) links[m.day] = {};
        menu[m.day][m.slot] = m.name;
        links[m.day][m.slot] = m.link;
    });
    return behalten;
}

// Speichern mit «Rückgängig»: setzt nur diese Woche zurück
function vkSpeichern(weekKey, plan, text) {
    const kopie = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o));
    const vorher = ['menu', 'menuLinks', 'vorkochen'].map(k => [k, kopie((appData[k] || {})[weekKey])]);
    const alt = vkPlan(weekKey);
    if (!appData.vorkochen) appData.vorkochen = {};
    const behalten = vkInsMenu(weekKey, alt, plan);
    appData.vorkochen[weekKey] = plan;
    saveData();
    renderCurrentTab();
    buzz(12);
    const rest = behalten ? ' ' + (behalten === 1 ? 'Eine eigene Mahlzeit bleibt' : behalten + ' eigene Mahlzeiten bleiben') + ' stehen.' : '';
    showToast(escapeHtml(text) + rest, () => {
        vorher.forEach(([k, wert]) => {
            if (!appData[k]) appData[k] = {};
            if (wert === undefined) delete appData[k][weekKey]; else appData[k][weekKey] = wert;
        });
        saveData();
        renderCurrentTab();
    }, 7000);
}

// Zufällig wählen, aber möglichst nichts aus dieser, der letzten und der vorletzten Woche
function vkWaehlen(pool, key, weekKey, auch) {
    const wochen = Object.keys(appData.vorkochen || {}).filter(w => w <= weekKey).sort().slice(-3).reverse();
    const zuletzt = wochen.map(w => ((appData.vorkochen[w] || {}).wahl || {})[key]).filter(Boolean);
    const liste = REZEPTE[pool].filter(r => r.id !== auch);
    const neu = liste.filter(r => !zuletzt.includes(r.id));
    const ohneLetztes = liste.filter(r => r.id !== zuletzt[0]);
    const wahl = neu.length ? neu : ohneLetztes.length ? ohneLetztes : liste;
    return wahl[Math.floor(Math.random() * wahl.length)].id;
}

function vkNeueWoche() {
    const weekKey = getWeekKey(selectedWeek);
    const alt = vkPlan(weekKey);
    const wahl = {};
    VK_PLAETZE.forEach(p => { wahl[p.key] = vkWaehlen(p.pool, p.key, weekKey); });
    const letzter = Object.keys(appData.vorkochen || {}).sort().pop();
    const personen = alt ? alt.personen : ((appData.vorkochen || {})[letzter] || {}).personen === 2 ? 2 : 1;
    vkSpeichern(weekKey, { wahl, personen, fertig: {} }, 'Die Woche ist geplant.');
}

function vkTauschen(key) {
    const weekKey = getWeekKey(selectedWeek), alt = vkPlan(weekKey);
    const platz = VK_PLAETZE.find(p => p.key === key);
    if (!alt || !platz) return;
    const id = vkWaehlen(platz.pool, key, weekKey, alt.wahl[key]);
    const fertig = { ...alt.fertig };
    delete fertig[key];
    vkSpeichern(weekKey, { ...alt, wahl: { ...alt.wahl, [key]: id }, fertig }, 'Neu: ' + vkRezept(platz.pool, id).name + '.');
}

function vkPersonen(anzahl) {
    const weekKey = getWeekKey(selectedWeek), plan = vkPlan(weekKey);
    if (!plan) return;
    appData.vorkochen[weekKey] = { ...plan, personen: anzahl };
    saveData();
    renderVorkochen();
    buzz(5);
}

function vkFertig(key) {
    const weekKey = getWeekKey(selectedWeek), plan = vkPlan(weekKey);
    if (!plan) return;
    const fertig = { ...plan.fertig };
    if (fertig[key]) delete fertig[key]; else fertig[key] = true;
    appData.vorkochen[weekKey] = { ...plan, fertig };
    saveData();
    renderVorkochen();
    buzz(fertig[key] ? 12 : 6);
}

// ---------- Mengen ----------
// Nicht Messbares aufrunden (halbe Stücke erlaubt), Gramm auf 5 g
function vkMenge(menge, einheit) {
    const schritt = einheit === 'g' ? (menge >= 100 ? 10 : 5) : 0.5;
    const n = Math.ceil(menge / schritt - 1e-6) * schritt;
    return (String(n).replace('.5', '½').replace(/^0½/, '½')) + ' ' + einheit;
}

const vkFaktor = (platz, r, plan) => platz.tage.length * plan.personen / r.p;

function vkEinkauf(plan) {
    const summe = new Map();
    const dazu = (zutaten, faktor) => zutaten.forEach(([menge, einheit, name, category]) => {
        const id = name + '|' + einheit;
        const e = summe.get(id) || { menge: 0, einheit, name, category };
        e.menge += menge * faktor;
        summe.set(id, e);
    });
    VK_PLAETZE.forEach(p => {
        const r = vkRezept(p.pool, plan.wahl[p.key]);
        dazu(r.z, vkFaktor(p, r, plan));
    });
    Object.values(VK_TAEGLICH).forEach(m => dazu(m.z, VK_TAGE.length));
    return [...summe.values()].map(e => ({ text: e.name + ', ' + vkMenge(e.menge, e.einheit), category: e.category }));
}

function vkAufEinkaufsliste() {
    const plan = vkPlan(getWeekKey(selectedWeek));
    if (!plan) return;
    const offen = new Set(appData.shopping.filter(i => !i.checked).map(i => i.text.toLowerCase()));
    const neu = vkEinkauf(plan).filter(i => !offen.has(i.text.toLowerCase()))
        .map(i => ({ id: newId(), text: i.text, category: i.category, checked: false }));
    if (!neu.length) { showToast('Steht schon alles auf der Einkaufsliste', null, 2500); return; }
    appData.shopping.push(...neu);
    saveData();
    buzz(12);
    const ids = new Set(neu.map(i => i.id));
    showToast(neu.length + ' Zutaten auf der Einkaufsliste', () => {
        appData.shopping = appData.shopping.filter(i => !ids.has(i.id));
        saveData();
        renderCurrentTab();
    }, 5000);
}

// ---------- Vorrat ----------
const vkKurz = t => VK_TAGE[t].slice(0, 2);

function vkVorrat(platz) {
    if (platz.ort === 'frisch') return 'Am Sonntag Blätter waschen und trocken in den Kühlschrank. Früchte und Sauce erst beim Essen dazugeben (' + platz.tage.map(vkKurz).join(', ') + ').';
    const kalt = platz.tage.filter(t => platz.ort === 'kalt' || t < 2), tk = platz.tage.filter(t => !kalt.includes(t));
    return [kalt.length ? 'Kühlschrank: ' + kalt.map(vkKurz).join(', ') : '', tk.length ? 'Tiefkühler: ' + tk.map(vkKurz).join(', ') : ''].filter(Boolean).join(' · ');
}

// Eingefrorene Gerichte dieses Tages, die noch so im Menü stehen
function vkGefroren(weekKey, tag) {
    const plan = vkPlan(weekKey);
    if (!plan) return [];
    const menu = (appData.menu[weekKey] || {})[VK_TAGE[tag]] || {};
    return VK_PLAETZE.filter(p => p.ort === 'tk' && tag >= 2 && p.tage.includes(tag))
        .map(p => vkRezept(p.pool, plan.wahl[p.key]).name).filter(name => menu.zmittag === name || menu.znacht === name);
}

// Dashboard: was heute Abend aus dem Tiefkühler muss
function vkAuftauenHtml() {
    const morgen = new Date().getDay();      // Sonntag = 0, und morgen ist Montag = 0 in VK_TAGE
    const namen = vkGefroren(getWeekKey(new Date().getDay() === 0 ? 1 : 0), morgen);
    return namen.length ? '<div class="today-meal today-next"><span>Auftauen</span><span>Heute Abend für morgen in den Kühlschrank stellen: ' + escapeHtml(namen.join(', ')) + '</span></div>' : '';
}

// ---------- Ansicht ----------
const vkTaeglichHtml = (titel, key) => '<div class="meal-section"><div class="meal-label">' + titel + '</div><div class="meal-daily">' + escapeHtml(VK_TAEGLICH[key].name) + '</div></div>';

function renderVorkochen() {
    const weekKey = getWeekKey(selectedWeek), plan = vkPlan(weekKey);
    const sonntag = new Date(weekKey + 'T12:00:00');
    sonntag.setDate(sonntag.getDate() - 1);
    document.getElementById('vk-datum').textContent = 'Kochtag: Sonntag, ' + sonntag.getDate() + '.' + (sonntag.getMonth() + 1) + '.';
    document.getElementById('vk-neu').textContent = plan ? 'Neu mischen' : 'Woche zusammenstellen';
    const el = document.getElementById('vk-inhalt');
    if (!plan) {
        el.innerHTML = '<div class="empty-state">Noch nichts geplant</div><p class="section-hint">Die App wählt drei Zmittag mit Tempeh, Linsen und Kichererbsen oder Bohnen, dazu Salate und eine Suppe. Alle Rezepte brauchen höchstens 20 Minuten Arbeit.</p>';
        return;
    }
    const karte = p => {
        const r = vkRezept(p.pool, plan.wahl[p.key]);
        const portionen = p.tage.length * plan.personen, f = vkFaktor(p, r, plan), fertig = !!plan.fertig[p.key];
        const seite = /fooby/.test(r.link) ? 'Fooby' : /migusto/.test(r.link) ? 'Migusto' : 'Swissmilk';
        return '<div class="vk-karte' + (fertig ? ' fertig' : '') + '"><div class="vk-kopf">' +
            '<div role="checkbox" tabindex="0" aria-checked="' + fertig + '" aria-label="' + escapeHtml(r.name) + ' ist vorbereitet" class="checkbox ' + (fertig ? 'checked' : '') + '" onclick="vkFertig(\'' + p.key + '\')"></div>' +
            '<h3>' + escapeHtml(r.name) + '</h3></div>' +
            '<p><strong>' + portionen + ' Portionen</strong> · ' + r.aktiv + ' Min. Arbeit' + (r.total > r.aktiv ? ', fertig in ' + r.total + ' Min.' : '') + '</p>' +
            '<p class="vk-vorrat">' + vkVorrat(p) + '</p>' +
            '<a class="recipe-link" href="' + escapeHtml(r.link) + '" target="_blank" rel="noopener">Rezept bei ' + seite + '</a>' +
            '<details><summary>Zutaten für ' + portionen + ' Portionen</summary><ul>' +
            r.z.map(([m, e, n]) => '<li>' + escapeHtml(vkMenge(m * f, e) + ' ' + n) + '</li>').join('') + '</ul></details>' +
            (r.tipp ? '<p class="vk-tipp">' + escapeHtml(r.tipp) + '</p>' : '') +
            '<button class="ghost-btn" onclick="vkTauschen(\'' + p.key + '\')">Anderes Rezept</button></div>';
    };
    const kochen = VK_PLAETZE.filter(p => p.ort !== 'frisch'), frisch = VK_PLAETZE.filter(p => p.ort === 'frisch');
    const minuten = kochen.reduce((s, p) => s + vkRezept(p.pool, plan.wahl[p.key]).aktiv, 0);
    el.innerHTML =
        '<div class="vk-personen" role="group" aria-label="Personen"><span>Kochen für</span>' + [1, 2].map(n =>
            '<button class="filter-tab' + (plan.personen === n ? ' active' : '') + '" aria-pressed="' + (plan.personen === n) + '" onclick="vkPersonen(' + n + ')">' + (n === 1 ? '1 Person' : '2 Personen') + '</button>').join('') + '</div>' +
        '<button class="add-btn vk-breit" onclick="vkAufEinkaufsliste()">Zutaten auf die Einkaufsliste</button>' +
        '<h3 class="category-header">Am Sonntag kochen</h3><p class="section-hint">Zusammen rund ' + minuten + ' Minuten Arbeit, wenn du eins nach dem anderen machst. Vieles kocht nebeneinander.</p>' +
        kochen.map(karte).join('') +
        '<h3 class="category-header">Frisch gemischt</h3>' + frisch.map(karte).join('') +
        '<h3 class="category-header">Jeden Tag für Carmen</h3><p class="section-hint">Frühstück: ' + escapeHtml(VK_TAEGLICH.fruehstueck.name) + '. Zvieri: ' + escapeHtml(VK_TAEGLICH.zvieri.name) + '. Die Zutaten für sieben Tage sind auf der Einkaufsliste dabei.</p>' +
        '<p class="section-hint">Gerichte rasch abkühlen lassen und innert zwei Stunden kühl stellen. Was ab Mittwoch gegessen wird, einfrieren und am Vorabend im Kühlschrank auftauen. Öl, Essig, Senf, Bouillon und Gewürze stehen nicht auf der Einkaufsliste.</p>';
}
