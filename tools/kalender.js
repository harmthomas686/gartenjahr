const fs=require('fs');
// Erzeugt gartenjahr.ics (jährliche Erinnerungen) aus daten.js. Aufruf: node tools/kalender.js
const path=require('path');const root=path.join(__dirname,'..');
const {M,T,CATS}=new Function(fs.readFileSync(path.join(root,'daten.js'),'utf8')+';return {M,T,CATS}')();
const esc=s=>s.replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
const fold=l=>{const b=Buffer.from(l);if(b.length<=74)return l;let out=[],cur='';for(const ch of l){if(Buffer.byteLength(cur+ch)>(out.length?73:74)){out.push(cur);cur=''}cur+=ch}out.push(cur);return out.join('\r\n ')};
const ev=[];let n=0;
const add=(date,sum,desc,alarm='-PT0M')=>{ev.push(['BEGIN:VEVENT',`UID:gartenjahr-${n++}@garten.local`,'DTSTAMP:20261221T000000Z',`DTSTART:${date}T090000`,`DTEND:${date}T093000`,'RRULE:FREQ=YEARLY',`SUMMARY:${esc(sum)}`,`DESCRIPTION:${esc(desc)}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${esc(sum)}`,`TRIGGER:${alarm}`,'END:VALARM','END:VEVENT'])};
for(let m=1;m<=12;m++){const ts=T.filter(t=>t[0].includes(m));if(!ts.length)continue;
 const y=m===12?2026:2027;const d=`${y}${String(m).padStart(2,'0')}${m===12?'22':'01'}`;
 const desc=ts.map(t=>`• ${t[3]} [${CATS[t[1]][0]}; ${t[2].join(', ')}]${t[0][0]!==m?' (läuft weiter)':''}\n${t[4]}`).join('\n\n');
 add(d,`🌳 Gartenarbeiten ${M[m-1]} (${ts.length})`,desc);}
const fix=[
['20270215','Pfirsich: Kräuselspritzung vorbereiten','Bei Knospenschwellen (meist Ende Feber/Anfang März) zugelassenes Kupfermittel spritzen, nach 10–14 Tagen wiederholen.'],
['20270301','Pflanzschnitt der Bäume von 2026','Kirsche Carmen, Zwetschke Haganta, Marille Aramis jetzt; Pfirsiche Poysdorfer und Jayhaven erst zur Blüte.'],
['20270315','Austriebsspritzung mit Öl (Mausohrstadium)','Apfel, Birne, Zwetschke, Holler und Pfaffenhütchen. Zugelassenes Raps- oder Paraffinöl, Dosis laut Etikett. Rechner in der App unter „Spritzen“.'],
['20270501','Kontrolle: Blattläuse, Spitzendürre, Gespinstmotte','Triebspitzen von Holler, Pfaffenhütchen, Kirsche, Zwetschke ansehen; Monilia-Triebe ins Gesunde schneiden.'],
['20270515','Kirsche Carmen: Gelbtafeln aufhängen','Sobald die Früchte von Grün nach Gelb umfärben.'],
['20270610','Sommerriss: Wasserschosse und Konkurrenztriebe ausreißen','Bei allen jungen Bäumen grün ausreißen, flache Seitentriebe waagrecht stellen. Ende Juni wiederholen.'],
['20270605','Flieder: Verblühtes und Formschnitt','Gleich nach der Blüte, spätestens Ende Juni – danach kostet der Schnitt die Blüte im nächsten Jahr.'],
['20270705','Pfeifenstrauch: Schnitt nach der Blüte','Verblühte Triebe bis zu einem jungen Seitentrieb zurücknehmen. Vorher auf Nester schauen.'],
['20270801','Blutpflaume: Erziehungsschnitt','Nach der Brutzeit: Mitte erhalten, Konkurrenz- und Innentriebe entfernen. Grüne Wildtriebe am Stamm abreißen.'],
['20270815','Hainbuchenhecke: Formschnitt nach der Brutzeit','Vorher Hecke auf besetzte Nester prüfen, belegte Abschnitte später. Trapezform, bis Mitte September fertig.'],
['20270625','Früchte ausdünnen','Nach dem Junifruchtfall: Pfirsich, Marille, Apfel. Junge Bäume nur wenig tragen lassen.'],
['20270720','Schnitt nach der Ernte: Kirsche, Marille','Direkt nach der Ernte schneiden.'],
['20270925','Leimringe anlegen','Apfel, Birne, Kirsche, Zwetschke gegen Frostspanner.'],
['20271025','Pfirsich: Kupferspritzung bei Blattfall','Bei etwa drei Viertel Blattfall.'],
['20270115','Wildbienen-Nisthilfe reinigen','Kokons herauslösen, verschimmelte oder von Milben befallene Zellen entsorgen, Bretter reinigen, Kokons kühl lagern.'],
['20270215','Haselnuss: Verjüngung und Aufbau','Älteste Triebe bodennah entfernen (ab ca. 8 Jahren), junge Sträucher auf 5–8 Haupttriebe lenken. Formschnitt nach der Kätzchenblüte.'],
['20270301','Bienen-Kokons ins Freie','Sobald die Palmkätzchen blühen: Schlupfkasten neben die Nisthilfe stellen.'],
['20270420','Palmkätzchen schneiden','Nach dem Verblühen: Form- oder Verjüngungsschnitt.'],
['20270820','Eiben: Formschnitt nach der Brutzeit','Nester prüfen, Handschuhe tragen, Schnittgut nicht an Tiere.'],
['20271110','Weißanstrich an den Stämmen','Alle Obstbäume, besonders Marille und Pfirsich. Jungbäume vor Frost noch einmal gießen.'],
['20270415','Apfel: Blattläuse kontrollieren (NeemAzal)','Nur bei Befall: 3 ml NeemAzal-T/S pro Liter Wasser, bis Ende der Blüte. Nicht an Birne und auf Abdrift achten.'],
];
for(const [d,s,x] of fix)add(d,'🌳 '+s,x,'-P1D');
const out=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gartenjahr//DE','CALSCALE:GREGORIAN','X-WR-CALNAME:Gartenjahr',...ev.flat(),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
fs.writeFileSync(path.join(root,'gartenjahr.ics'),out);console.log(ev.length,'events',out.length,'bytes');
