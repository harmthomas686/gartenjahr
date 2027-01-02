// Gartenjahr – Daten: Pflanzen und Arbeiten.
// T: [Monate, Kategorie (s=Schnitt, p=Pflanzenschutz, f=Frostschutz, c=Pflege & Ernte), Pflanzengruppen, Titel, Text, nur/besonders Jungbäume]
// Diese Datei wird von der App, dem Pflegekalender und dem Kalender-Export gelesen.
var M=["Jänner","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];

var MS=["Jän","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];

var CATS={s:["Schnitt","#2b8a3e"],p:["Pflanzenschutz","#c2410c"],f:["Frostschutz","#2f6fb3"],c:["Pflege & Ernte","#8a6d1f"]};

var G=["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne","Beeren","Brombeeren","Erdbeeren","Holler","Kräuter","Weiden","Eiben","Wildrosen","Haselnuss","Flieder","Pfeifenstrauch","Hainbuche","Blutpflaume","Nützlinge","Sonstige"];

var TREES=[
["Pfirsich","Dixired",2022,"Hochstamm"],
["Pfirsich","Poysdorfer Weingartenpfirsich",2026,"Buschbaum (GF 677)"],
["Pfirsich","Jayhaven",2026,"Buschbaum (GF 677)"],
["Marille","Bergaron",2022,"Hochstamm"],
["Marille","Ungarische Beste",2022,"Hochstamm"],
["Marille","Bergeval Aramis",2026,"Halbstamm (SJA)"],
["Zwetschke","Čačaks Beste",2022,"Hochstamm"],
["Zwetschke","Hauszwetschke",2022,"Hochstamm"],
["Zwetschke","Haganta",2026,"Halbstamm (SJA)"],
["Mirabelle","Mirabelle von Nancy",2022,"Halbstamm"],
["Kirsche","Carmen",2026,"–"],
["Apfel","Topaz",2022,"Hochstamm"],
["Apfel","James Grieve",2022,"Hochstamm"],
["Birne","Boscs Flaschenbirne",2024,"Halbstamm"],
["Birne","Conference",2024,"Halbstamm"],
["Blutpflaume","Zierpflaume (Prunus cerasifera)",2024,"Hochstamm am Dreibock"]];

var OTHERS=[
["Beeren",["3 Stachelbeeren","2 Sommerhimbeeren Glen Ample (tragen am zweijährigen Holz)","ca. 5 m² Herbsthimbeeren","5 Ribisel"]],
["Brombeeren",["Navaho (stachellos, Ernte Juli–September)","Loch Ness (stachellos, 2–3 m)","Thornless Evergreen (stachellos, spät)"]],
["Erdbeeren",["ca. 20 Pflanzen, verschiedene Sorten"]],
["Holler",["Wild aufgegangen, auf Stamm erzogen","Haschberg (2024), unterer Garten, jährlich Läuse"]],
["Kräuter",["2 Rosmarin","Thymian","Minze"]],
["Weiden",["Palmkätzchen (Salweide), mehrstämmig","Silberweide, jung, wird mehrstämmig aufgebaut","Rosmarinweide (Salix rosmarinifolia)"]],
["Eiben",["Junge Eiben in einer Reihe"]],
["Wildrosen",["ca. 5 Sträucher (2023)"]],
["Nützlinge",["Wildbienen-Nisthilfe mit Nistbrettern (Mauerbienen)"]],
["Haselnuss",["2 Haselnusssträucher (2025, wild)","Korkenzieherhasel beim Haus"]],
["Flieder",["Gemeiner Flieder, Strauchreihe ca. 10 m"]],
["Pfeifenstrauch",["Pfeifenstrauch (Falscher Jasmin) bei der Einfahrt"]],
["Hainbuche",["Hainbuchenhecke an der Straße, ca. 50–60 m"]],
["Sonstige",["Pfaffenhütchen auf Hochstamm"]]];

var T=[
[[11,12,1,2],"f",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne"],"Weißanstrich an den Stämmen","Kalkanstrich schützt vor Frostrissen durch starke Sonne und kalte Nächte. Besonders wichtig bei Marille und Pfirsich. Nach starkem Regen kontrollieren und ausbessern.",1],
[[12,1,2],"p",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel"],"Fruchtmumien entfernen","Eingetrocknete Früchte am Baum und am Boden sind die Hauptquelle für Monilia. Abnehmen und in den Restmüll geben, nicht auf den Kompost."],
[[12,1,2],"f",["Kräuter"],"Rosmarin bei Kahlfrost abdecken","Bei Frost unter etwa −10 °C ohne Schnee mit Vlies oder Reisig schützen. An frostfreien, trockenen Tagen sparsam gießen, denn Rosmarin vertrocknet im Winter eher als er erfriert."],
[[12,1,2],"c",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne","Sonstige"],"Stammschutz und Wühlmäuse kontrollieren","Hasen- und Rehverbiss an jungen Stämmen prüfen, Manschetten kontrollieren. Frische Wühlmausgänge im Wurzelbereich der Jungbäume bekämpfen.",1],
[[12,1],"f",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne"],"Schneelast abschütteln","Nasser Schnee kann Äste junger Kronen abbrechen. Vorsichtig abklopfen.",1],
[[2,3],"s",["Apfel","Birne"],"Erziehungsschnitt Apfel und Birne","Bäume von 2022 und 2024: Mitte und 3–4 Leitäste fördern, Konkurrenztriebe und nach innen wachsende Triebe entfernen. Leitäste nur leicht einkürzen, auf eine nach außen zeigende Knospe."],
[[2,3],"s",["Beeren"],"Ribisel und Stachelbeeren auslichten","Triebe älter als 3–4 Jahre bodennah entfernen, 8–12 kräftige Triebe stehen lassen. Bei Stachelbeeren die Mitte luftig halten, das beugt Mehltau vor."],
[[2],"s",["Beeren"],"Herbsthimbeeren bodennah abschneiden","Alle Ruten knapp über dem Boden abschneiden. Die neuen Triebe tragen im selben Herbst."],
[[2,3],"s",["Holler"],"Holler auslichten","Abgetragene und alte Triebe entfernen, beim Stammholler die Krone luftig halten. Dichte, weiche Triebe ziehen Läuse an, daher beim Haschberg nicht stark düngen."],
[[2,3],"s",["Haselnuss"],"Haselnuss: Aufbau der jungen Sträucher","Die Sträucher von 2025 frei wachsen lassen und nur lenken: 5–8 kräftige, gut verteilte Haupttriebe behalten, schwache, kranke und sich kreuzende Triebe bodennah entfernen. Nicht einkürzen, denn die Nüsse wachsen an den jungen Seitentrieben."],
[[3],"s",["Haselnuss"],"Haselnuss: Formschnitt","Nach der Kätzchenblüte (März). Zu lange, überhängende oder störende Triebe auf einen tiefer sitzenden Seitentrieb ableiten statt zu stutzen. Das Innere luftig halten, damit Licht an die Fruchttriebe kommt."],
[[1,2,3],"s",["Haselnuss"],"Haselnuss: Verjüngungsschnitt","Ab einem Strauchalter von etwa 8 Jahren jedes Jahr die 1–3 ältesten, dicksten Triebe bodennah herausnehmen. Ein ganz vergreister Strauch kann auch komplett „auf den Stock gesetzt“ werden. Er treibt wieder aus, trägt dann aber 2–3 Jahre kaum Nüsse. Bis Anfang März schneiden und vorher auf Vogelnester schauen."],
[[8,9],"s",["Hainbuche"],"Hainbuchenhecke: Formschnitt nach der Brutzeit","Ökologisch schneiden: erst wenn die Jungvögel ausgeflogen sind, meist ab Mitte August. Vorher die Hecke abgehen und auf besetzte Nester achten (Altvögel mit Futter, Bettelrufe). Belegte Abschnitte stehen lassen und später schneiden. In Trapezform, unten breiter als oben. Bis Mitte September fertig sein, damit der Neuaustrieb vor dem Frost ausreift. Zur Straße hin Sicht und Verkehrszeichen frei halten und nichts in die Fahrbahn wachsen lassen. Das geht, wenn nötig, auch während der Brutzeit mit einem leichten Rückschnitt."],
[[11,12,1,2],"s",["Hainbuche"],"Hainbuchenhecke: Verjüngungsschnitt","Hainbuchen vertragen starken Rückschnitt bis ins alte Holz, am besten in der Saftruhe bei frostfreiem Wetter (nicht unter −5 °C). Abschnittsweise vorgehen: in einem Jahr die Oberseite und eine Flanke, im nächsten Jahr die andere. Bei 50–60 m Länge zusätzlich in Stücke von etwa 15–20 m teilen und jeden Winter nur ein Stück stark verjüngen. So bleibt immer genug dichte Hecke für die Vögel."],
[[6,7],"s",["Pfeifenstrauch"],"Pfeifenstrauch: Schnitt nach der Blüte","Er blüht im Mai und Juni am vorjährigen Holz. Nach der Blüte verblühte Triebe bis zu einem kräftigen jungen Seitentrieb zurückschneiden. Das ist Brutzeit: nur behutsam und nach einem Blick auf Nester, sonst das Auslichten auf den Winter verschieben."],
[[2,3],"s",["Pfeifenstrauch"],"Pfeifenstrauch: Auslichten und Verjüngung","Alle 2–3 Jahre die ältesten, grauen Triebe bodennah herausnehmen, junge kräftige stehen lassen. Das kostet ein paar Blüten, schont aber die Vögel. Ein stark verkahlter Strauch kann auf 20–30 cm zurückgeschnitten werden, blüht dann aber ein Jahr lang nicht. Einen jungen Strauch erst einmal wachsen lassen und nur schwache oder kreuzende Triebe entfernen."],
[[5,6],"s",["Flieder"],"Flieder: Verblühtes entfernen und Formschnitt","Gleich nach der Blüte die verwelkten Rispen einzeln mit der Schere abschneiden, vorher auf Nester schauen. Hier nur behutsam arbeiten, denn es ist Brutzeit. Größere Eingriffe gehören in den Verjüngungsschnitt im Winter. Nicht später als Ende Juni schneiden, denn Flieder legt die Blütenknospen fürs nächste Jahr schon im Sommer an, ein späterer Schnitt kostet die Blüte."],
[[2,3],"s",["Flieder"],"Flieder: Verjüngungsschnitt","Bei einer 10-m-Reihe abschnittsweise verjüngen: jedes Jahr etwa ein Drittel der Reihe, oder pro Strauch 1–3 der ältesten Triebe bodennah herausnehmen. So blüht die Reihe durchgehend weiter. Ein radikaler Rückschnitt auf 30–50 cm ist möglich, dann blüht dieser Teil aber 1–2 Jahre nicht."],
[[6,10],"s",["Flieder"],"Flieder: Ausläufer entfernen","Gemeiner Flieder bildet viele Wurzelausläufer. Unerwünschte möglichst nah am Ursprung ausreißen oder abstechen, nicht nur abmähen, sonst treiben sie stärker nach."],
[[3,4],"c",["Blutpflaume","Nützlinge"],"Blutpflaume: Blüte für Bienen","Die Blutpflaume blüht früh, im März oder April, rosa. Sie ist eine wichtige Frühtracht für Mauerbienen und Hummeln, deshalb vor und in der Blüte nicht schneiden."],
[[4],"c",["Blutpflaume"],"Blutpflaume: Dreibock und Bindungen prüfen","Jedes Frühjahr die Bänder lockern, damit nichts in die Rinde einwächst. Nach 2–3 Jahren, wenn der Baum fest steht, den Dreibock entfernen."],
[[5,6,7,8,9],"s",["Blutpflaume"],"Blutpflaume: grüne Wildtriebe entfernen","Triebe mit grünen Blättern aus dem Stamm unten oder aus dem Boden kommen von der Unterlage. Sobald sie zu sehen sind, am Ansatz abreißen oder abschneiden, sonst verdrängen sie die rote Sorte."],
[[8],"s",["Blutpflaume"],"Blutpflaume: Erziehungsschnitt nach der Brutzeit","Wie alles Steinobst im Sommer schneiden, dann heilen die Wunden gut, und im August ist die Brut vorbei. In den ersten Jahren nur lenken: eine durchgehende Mitte, konkurrierende Steiltriebe und nach innen wachsende Triebe entfernen. Nicht im Winter schneiden, sonst drohen Gummifluss und Pilzinfektionen."],
[[6],"s",["Haselnuss"],"Haselnuss: Wurzelschosse entfernen","Dünne Triebe, die aus dem Boden rund um den Strauch kommen, im Juni ausreißen oder am Ansatz abschneiden. Das bringt Kraft für die Nüsse. Ein paar kräftige behalten, wenn ältere Triebe ersetzt werden sollen."],
[[7,8],"p",["Haselnuss"],"Haselnussbohrer","Früh abfallende Nüsse mit kleinem Bohrloch laufend aufsammeln und entsorgen, damit die Larven nicht im Boden überwintern."],
[[8,9],"c",["Haselnuss"],"Haselnüsse ernten","Reife Nüsse fallen von selbst aus der Hülle. Regelmäßig aufsammeln, bevor Mäuse und Eichhörnchen sie holen, dann luftig trocknen."],
[[3],"s",["Haselnuss"],"Korkenzieherhasel: gerade Triebe entfernen","Nach der Kätzchenblüte. Gerade wachsende Triebe kommen meist von der Unterlage: am Ansatz entfernen, sonst überwuchern sie die gedrehten. Dazu sich kreuzende und zu dichte Äste herausnehmen. Alle paar Jahre einen alten Trieb bodennah."],
[[2,3],"s",["Wildrosen"],"Wildrosen: Verjüngungsschnitt","Alle 3–4 Jahre die ältesten, dicken und grauen Triebe bodennah herausnehmen, junge kräftige stehen lassen. Stark verkahlte Sträucher können ganz auf 20–30 cm zurückgeschnitten werden, blühen dann aber ein Jahr lang kaum."],
[[7,8],"s",["Wildrosen"],"Wildrosen: leichter Formschnitt","Nach der Blüte nur zu lange oder störende Triebe einkürzen. Verblühtes stehen lassen, daraus werden Hagebutten."],
[[10,11],"c",["Wildrosen"],"Wildrosen: Ausläufer abstechen","Wildrosen breiten sich über Ausläufer aus: unerwünschte mit dem Spaten abstechen. Die Hagebutten über den Winter für die Vögel hängen lassen."],
[[3,4],"c",["Weiden","Nützlinge"],"Palmkätzchen blühen lassen","Die Kätzchen von Salweide und Rosmarinweide sind eine der ersten Pollenquellen für Mauerbienen und Hummeln. Vor der Blüte nicht schneiden, für den Palmbuschen nur wenige Zweige nehmen."],
[[4,5],"s",["Weiden"],"Palmkätzchen: Form- oder Verjüngungsschnitt","Direkt nach dem Verblühen. Formschnitt: Triebe um ein Drittel bis zur Hälfte einkürzen. Verjüngung alle 2–3 Jahre: alle Triebe auf kurze Stummel zurücksetzen, die Weide treibt kräftig neu aus. Vorher auf Vogelnester schauen."],
[[4],"s",["Weiden"],"Rosmarinweide: Schnitt nach der Blüte","Die Rosmarinweide bleibt klein, meist 1–1,5 m. Gleich nach dem Verblühen schneiden, dann trägt sie im nächsten Frühjahr wieder reichlich Kätzchen. Jedes Jahr: verblühte Triebe um etwa ein Drittel einkürzen, damit sie dicht und buschig bleibt. Alle 3–4 Jahre: die ältesten Triebe bodennah herausnehmen, verkahlte Sträucher können auch kräftig zurückgeschnitten werden. Im April beginnt die Brutzeit: vorher kurz nach Nestern schauen. Ist ein Nest drin, den Schnitt auf den Spätwinter verschieben. Das kostet ein paar Kätzchen, schadet der Weide aber nicht."],
[[2,3],"s",["Weiden"],"Silberweide: mehrstämmig aufbauen","Im Spätwinter vor dem Austrieb, an einem frostfreien Tag. Einmalig zum Start: den jungen Stamm 5–10 cm über dem Boden abschneiden („auf den Stock setzen“) und den Pfahl entfernen. Im ersten Sommer alle Triebe wachsen lassen. Im nächsten Spätwinter 4–6 kräftige, gut verteilte Triebe behalten, die möglichst tief und mit Abstand entspringen, den Rest bodennah entfernen. So lässt sich bei Befall durch den Weidenbohrer ein einzelner Trieb ganz herausnehmen.",1],
[[2,3],"s",["Weiden"],"Silberweide: gestaffelt verjüngen","Sobald die mehrstämmige Weide aufgebaut ist: alle 1–2 Jahre den ältesten, dicksten Trieb bodennah herausnehmen und einen jungen nachziehen. So bleibt sie klein und das Holz jung, das ist für den Weidenbohrer weniger attraktiv. Vorher auf Vogelnester schauen. Die Ruten eignen sich zum Flechten oder als Rankhilfe."],
[[5,6,7,8,9],"p",["Weiden","Apfel","Birne","Kirsche"],"Weidenbohrer: Stämme kontrollieren","Einmal im Monat den unteren Stamm ansehen: Löcher von etwa 1–2 cm, grobes rotbraunes Bohrmehl und Geruch nach Holzessig deuten auf Befall hin. Bei mehrstämmigen Weiden den befallenen Trieb bis ins gesunde Holz zurückschneiden, bis kein Gang mehr zu sehen ist, und das Holz nicht liegen lassen. Veredelte Obstbäume nicht bodennah abschneiden, sonst treibt nur die Unterlage aus. Zur Flugzeit von etwa Juni bis August Wunden vermeiden, auch durch Mäher und Trimmer. Ähnliche Löcher macht der Moschusbock, daher vor dem Schneiden genau hinschauen."],
[[8,9],"s",["Eiben"],"Eiben: Formschnitt nach der Brutzeit","Ab Mitte August, wenn die Jungvögel ausgeflogen sind. Dichte Eiben sind beliebte Nistplätze, vorher kontrollieren. Junge Eiben seitlich leicht einkürzen, die Spitze erst bei der gewünschten Höhe. Eiben sind in allen Teilen giftig: Handschuhe tragen, Schnittgut nicht an Tiere geben."],
[[2,3],"s",["Eiben"],"Eiben: Verjüngungsschnitt","Eiben treiben auch aus altem Holz wieder aus. Starken Rückschnitt im Spätwinter vor dem Austrieb machen. Bei großen Hecken auf zwei Jahre verteilen: erst eine Seite, im Jahr darauf die andere."],
[[4,5,6,7,8,9],"c",["Eiben"],"Junge Eiben gießen","Eiben wurzeln anfangs flach und vertragen keine Trockenheit, aber auch keine Staunässe. Gelbe oder braune Triebspitzen deuten meist auf eines von beiden oder auf Wintersonne hin."],
[[11,12,1],"c",["Nützlinge"],"Wildbienen-Nisthilfe reinigen","Von November bis Jänner, wenn die Bienen als Kokons ruhen. Nistbretter öffnen, die Kokons der Mauerbienen vorsichtig herauslösen. Zellen mit Schimmel, Milben (feiner brauner Staub) oder Fliegenmaden entsorgen. Bretter mit Bürste und heißem Wasser reinigen und gut trocknen, keine Reinigungsmittel."],
[[11,12,1,2],"c",["Nützlinge"],"Bienen-Kokons richtig lagern","Kühl (etwa 0–6 °C, z. B. im Schuppen oder unbeheizten Keller), trocken und mäusesicher in einer Schachtel. Nicht im warmen Haus, sonst schlüpfen die Bienen zu früh."],
[[3],"c",["Nützlinge"],"Kokons ins Freie bringen","Wenn die Palmkätzchen zu blühen beginnen, die Kokons in einem Schlupfkasten mit kleinem Ausflugloch neben die gereinigte Nisthilfe stellen. Die Nisthilfe sonnig nach Südosten, regengeschützt und fest montiert aufhängen. Eine Lehmstelle in der Nähe hilft beim Verschließen der Zellen."],
[[3,4,5,6,7,8],"c",["Hainbuche","Eiben","Flieder","Pfeifenstrauch","Wildrosen","Haselnuss","Weiden","Nützlinge"],"Brutzeit: Hecken und Sträucher schonen","Von März bis Mitte August keine größeren Schnitte an Hecken und Sträuchern. Nur kleine Pflegeschnitte, und nur nach einem Blick auf besetzte Nester. Verjüngungsschnitte im Winter, immer abschnittsweise, damit Deckung und Futter bleiben. Schnittgut als Reisighaufen oder Benjeshecke liegen lassen, das gibt Unterschlupf für Igel, Zaunkönig und Insekten."],
[[3,4,5],"p",["Nützlinge","Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne"],"Bienenschutz beim Spritzen","In der Blüte keine bienengefährlichen Mittel spritzen (Angabe auf der Packung). Wenn nötig abends spritzen, wenn keine Bienen fliegen, und blühende Untersaat vorher mähen."],
[[2,3],"p",["Pfirsich"],"Kräuselkrankheit vorbeugen","Spritzung mit einem zugelassenen Kupfermittel bei Knospenschwellen, meist Ende Februar bis Anfang März. Nach 10–14 Tagen wiederholen. Später wirkt nichts mehr, der Pilz sitzt dann schon im Blatt."],
[[3,4],"p",["Apfel","Birne","Zwetschke","Holler","Sonstige"],"Austriebsspritzung mit Öl","Zum Knospenaufbruch (Mausohrstadium) ein zugelassenes Rapsöl- oder Paraffinölpräparat gegen überwinternde Läuse- und Spinnmilbeneier und Schildläuse. Auch das Pfaffenhütchen behandeln: Es ist Winterwirt der Schwarzen Bohnenlaus. Sunspray 11E hat auf dem Etikett keine Anwendung für Obstbäume. Dosierrechner und Wetterfenster stehen in der App unter „Spritzen“."],
[[3],"s",["Kirsche","Marille","Zwetschke","Pfirsich"],"Pflanzschnitt der neuen Bäume","Bäume von 2026: Mitteltrieb und 3–4 gut verteilte Seitentriebe wählen, übrige entfernen. Seitentriebe auf gleiche Höhe einkürzen (Saftwaage), Mitte etwas höher lassen. Pfirsiche erst zur Blüte schneiden.",1],
[[3,4],"s",["Pfirsich"],"Pfirsichschnitt zur Blüte","Pfirsiche tragen nur am einjährigen Holz. Zur Blüte abgetragene Triebe entfernen und junge Fruchttriebe einkürzen. Lieber jedes Jahr kräftig als selten."],
[[3,4],"f",["Pfirsich","Marille"],"Spätfrost während der Blüte","Bei angekündigten Frostnächten kleine Bäume, vor allem die Buschbäume, abends mit Vlies abdecken und morgens wieder abnehmen."],
[[3],"c",["Erdbeeren"],"Erdbeeren säubern","Abgestorbene Blätter entfernen, Boden lockern, Kompost geben."],
[[4],"s",["Kräuter"],"Rosmarin und Thymian zurückschneiden","Nach den letzten starken Frösten erfrorene Spitzen entfernen und leicht in Form schneiden, nicht ins alte, kahle Holz."],
[[4,5],"p",["Marille","Kirsche","Pfirsich","Zwetschke"],"Monilia-Spitzendürre","Bei feuchtem Wetter in der Blüte welken ganze Triebspitzen. Befallene Triebe sofort 20–30 cm ins Gesunde zurückschneiden."],
[[4,5,6],"p",["Holler","Kirsche","Zwetschke","Pfirsich","Apfel","Sonstige"],"Blattläuse kontrollieren","Wöchentlich Triebspitzen ansehen. Erstbefall mit scharfem Wasserstrahl abspritzen oder ausbrechen, Marienkäfer und Florfliegen schonen. Bei starkem Befall ein zugelassenes Kaliseifenpräparat."],
[[4,5,6,7,8,9],"c",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne","Blutpflaume"],"Jungbäume gießen","Auch die junge Blutpflaume. Bei Trockenheit einmal pro Woche 20–40 Liter pro Baum, langsam und durchdringend. Baumscheibe mulchen und frei von Gras halten. Gilt für die Bäume von 2024 und 2026.",1],
[[5],"p",["Kirsche"],"Kirschfruchtfliege","Gelbtafeln aufhängen, sobald die Früchte von Grün nach Gelb umfärben. Carmen reift spät, daher besonders gefährdet."],
[[5,6],"p",["Beeren"],"Stachelbeeren: Mehltau und Blattwespe","Weißer Belag an Triebspitzen: befallene Spitzen abschneiden. Kahlfraß durch grüne Larven der Stachelbeerblattwespe: früh absammeln."],
[[5],"p",["Sonstige"],"Gespinstmotte am Pfaffenhütchen","Weiße Gespinste früh herausschneiden. Der Strauch erholt sich auch nach Kahlfraß meist wieder."],
[[5],"c",["Erdbeeren"],"Stroh unterlegen","Unter die Fruchtstände legen, das hält die Früchte sauber und trocken und verringert Grauschimmel."],
[[6],"c",["Pfirsich","Marille","Apfel"],"Früchte ausdünnen","Nach dem natürlichen Junifruchtfall zu dichten Behang ausdünnen: Pfirsich etwa eine Frucht pro 10–15 cm. Junge Bäume nur wenige Früchte tragen lassen."],
[[6,7],"s",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne"],"Sommerriss bei Jungbäumen","Steile Konkurrenztriebe und Wasserschosse noch grün ausreißen. Flache Seitentriebe mit Spreizhölzern oder Schnur waagrechter stellen.",1],
[[6,7,8],"p",["Zwetschke"],"Pflaumenwickler","Madige Früchte (auch Mirabelle) deuten auf Pflaumenwickler. Pheromonfallen zeigen den Flug an, befallene Früchte früh absammeln."],
[[6],"c",["Holler"],"Hollerblüten ernten","Bei trockenem Wetter vormittags ernten. Nicht alle Dolden nehmen, wenn Beeren gewünscht sind."],
[[7,8],"s",["Kirsche","Marille"],"Schnitt nach der Ernte","Kirschen und Marillen im Sommer schneiden, nicht im Winter: Die Wunden heilen dann schneller, es gibt weniger Gummifluss und Pilzbefall."],
[[7,8],"s",["Beeren"],"Sommerhimbeeren (Glen Ample) schneiden","Glen Ample trägt am zweijährigen Holz. Abgetragene Ruten nach der Ernte bodennah entfernen. Von den neuen Ruten 8–10 kräftige pro Meter stehen lassen."],
[[7,8],"c",["Erdbeeren"],"Erdbeeren nach der Ernte","Ausläufer entfernen (oder zur Vermehrung bewurzeln lassen), altes Laub zurückschneiden, leicht düngen. Beete alle 3–4 Jahre neu anlegen, Neupflanzung bis Mitte September."],
[[8,9],"s",["Apfel","Birne"],"Sommerschnitt Apfel und Birne","Wasserschosse und zu dichte Triebe entfernen. Das bremst das Wachstum und bringt Licht an die Früchte."],
[[8,9],"s",["Zwetschke"],"Zwetschke und Mirabelle auslichten","Nach der Ernte zu dichte und nach innen wachsende Triebe herausnehmen."],
[[9,10],"p",["Apfel","Birne","Kirsche","Zwetschke"],"Leimringe anlegen","Ende September bis Oktober gegen den Frostspanner, der an den Stämmen hochklettert. Bis Februar hängen lassen."],
[[10,11],"p",["Pfirsich"],"Kräuselkrankheit: Herbstbehandlung","Bei etwa drei Viertel Blattfall eine Kupferspritzung. Das ergänzt die Behandlung im Februar."],
[[10,11],"p",["Apfel","Pfirsich","Birne"],"Krankes Laub entfernen","Laub mit Schorf oder Kräuselflecken zusammenrechen und entsorgen, das senkt den Befall im Frühjahr. James Grieve ist schorfanfällig, Topaz weitgehend resistent."],
[[11],"f",["Kräuter"],"Rosmarin einwintern","Wurzelbereich mulchen und Vlies bereitlegen. Ein geschützter Platz an einer Hauswand hilft am meisten."],
[[11],"c",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne"],"Vor dem Frost durchdringend gießen","Bei trockenem Herbst die Jungbäume vor dem Bodenfrost noch einmal kräftig gießen.",1],
[[2,3],"s",["Brombeeren"],"Brombeeren: Ruten anbinden und Seitentriebe einkürzen","Die vorjährigen Ruten fächerförmig am Gerüst anbinden. Ihre Seitentriebe auf 2–3 Knospen einkürzen, daran wachsen die Früchte. Erfrorene Spitzen entfernen."],
[[5,6,7],"c",["Brombeeren"],"Brombeeren: Jungruten lenken","Pro Pflanze 4–6 kräftige neue Ruten behalten und getrennt von den tragenden Ruten anbinden, die übrigen bodennah entfernen. So bleibt der Strauch luftig und übersichtlich."],
[[7,8,9],"c",["Brombeeren"],"Brombeeren ernten","Navaho ab Juli, Loch Ness ab August, Thornless Evergreen am spätesten bis in den Herbst. Nur vollreife, tiefschwarze Früchte pflücken, alle 2–3 Tage durchgehen."],
[[7,8,9],"p",["Brombeeren","Beeren"],"Kirschessigfliege","Bei späten Beeren (Thornless Evergreen, Loch Ness, Herbsthimbeeren) oft und vollständig ernten, überreife und faulende Früchte entfernen. Bei starkem Befall ein feinmaschiges Netz."],
[[10,11],"s",["Brombeeren"],"Brombeeren: abgetragene Ruten entfernen","Nach der Ernte die Ruten, die getragen haben, bodennah abschneiden, wie es auf dem Etikett von Navaho steht. Das beugt auch der Brombeergallmilbe vor, die rote, nicht ausreifende Früchte verursacht."],
[[12],"c",["Pfirsich","Marille","Zwetschke","Kirsche","Apfel","Birne","Beeren","Brombeeren","Erdbeeren","Holler","Kräuter","Weiden","Eiben","Wildrosen","Haselnuss","Flieder","Pfeifenstrauch","Hainbuche","Blutpflaume","Nützlinge","Sonstige"],"Planung fürs neue Jahr","Etiketten und Sorten notieren, Material bereitstellen: Vlies, Leimringe, Gelbtafeln, Kupfer- und Ölpräparat."],
[[4,5],"p",["Apfel"],"Apfel: Blattläuse mit NeemAzal-T/S","Nur bei sichtbarem Befall, möglichst früh, bevor sich die Blätter einrollen, und spätestens bis Ende der Blüte. 3 ml pro Liter Wasser, Abstand mindestens 10 Tage, höchstens 4-mal. Nicht an Birne: Conference bekommt schon durch Abdrift Blattschäden. Neem wirkt langsam, die Läuse hören auf zu fressen und fallen nicht sofort ab. Dosierung und Wetterfenster stehen in der App unter „Spritzen“."]
];

// Spritzmittel für den Dosierrechner. ml = Milliliter pro Liter Wasser (null = keine Dosis für Obstbäume).
// abstand = Mindestabstand in Tagen, max = höchstens so oft pro Jahr (für die Warnungen im Spritztagebuch).
// pflanzen: "ja" = passt, "etikett" = nur wenn die Kultur auf dem Etikett steht, "nein" = nicht anwenden.
// Quellen: Etiketten/Produktseiten (Nufarm, Neudorff), AGES-Warndienst, LWG Bayern. Es gilt immer das Etikett der eigenen Packung.
var MITTEL=[
{id:"oel",name:"Austriebsspritzmittel (Paraffinöl)",ml:20,aendern:true,saison:"oel",tmin:8,frostfrei:true,
 pflanzen:{Apfel:"ja",Birne:"ja",Zwetschke:"ja",Kirsche:"ja",Marille:"ja",Pfirsich:"ja",Holler:"etikett","Pfaffenhütchen":"etikett"},
 wann:"Vom Knospenschwellen bis zum Mausohrstadium, hier meist Mitte März bis Mitte April. Sind die Blättchen schon entfaltet, nicht mehr spritzen, sonst nehmen sie Schaden.",
 punkte:["20 ml pro Liter (2 %) gilt für Mittel wie Promanal Neu. Steht auf deiner Packung etwas anderes, den Wert oben ändern.","Nur bei trockenem, frostfreiem Wetter. Öl wirkt durch Ersticken: Stamm, Äste und Knospen rundum tropfnass spritzen.","Anzahl der Anwendungen laut Packung, oft nur eine."]},
{id:"neem",name:"NeemAzal-T/S",ml:3,abstand:10,max:4,saison:"neem",tmin:8,
 pflanzen:{Apfel:"ja",Birne:"nein",Zwetschke:"etikett",Kirsche:"etikett",Marille:"etikett",Pfirsich:"etikett",Holler:"etikett","Pfaffenhütchen":"etikett"},
 nein:"Nicht an Birne anwenden. Conference gehört zu den empfindlichen Sorten und bekommt schon durch Abdrift Blattschäden. Der Hersteller rät bei Birnen generell ab, also auch Boscs Flaschenbirne auslassen.",
 wann:"Bei den ersten Läusen, bevor sich die Blätter einrollen. Beim Apfel spätestens bis Ende der Blüte.",
 punkte:["Abstand mindestens 10 Tage, höchstens 4 Anwendungen.","Zu Captan- und Delan-Mitteln beim Apfel mindestens 5 Tage Abstand halten (Gala und Braeburn 21 Tage).","Auf Abdrift achten: nicht spritzen, wenn der Wind zu den Birnen weht.","Nicht bienengefährlich (B4), trotzdem besser abends spritzen, wenn keine Bienen fliegen.","Wirkt langsam: Die Läuse hören auf zu fressen, fallen aber nicht sofort ab."]},
{id:"sunspray",name:"Sunspray 11E",ml:null,
 pflanzen:{},
 nein:"Keine Dosis für Obstbäume. Auf dem Etikett steht nur „Zusatz zu Spritzbrühen“ für Blattherbizide im Feldbau (3 Liter pro Hektar), ohne Pflanzenschutzmittel-Registernummer. Laut Plattner-Mühle anscheinend gleichwertig mit anderen Ölpräparaten, eine Zulassung für Obst ist damit aber nicht belegt. Achtung: Die 20 ml pro Liter vom Austriebsspritzmittel nicht übernehmen, denn der Ölgehalt kann deutlich höher sein. Erst Registernummer und Dosis für Obst schriftlich geben lassen.",
 wann:"Für Obstbäume keine Angabe auf dem Etikett.",punkte:[]}
];

// Gießregeln für die Wasserbilanz (Verdunstung minus Regen). Werte sind Richtwerte für mittelschweren Boden.
// schwelle = Wasserdefizit in mm, ab dem gegossen wird · kc = Wasserbedarf im Vergleich zu Rasen · alter = Standjahre der Bäume von–bis
// Muss gültiges JSON bleiben, tools/gartenwetter.py liest den Block mit.
var GIESSEN=[
{"id":"jung","name":"Frisch gepflanzte Bäume","alter":[0,1],"schwelle":22,"kc":0.8,"menge":"20–40 Liter pro Baum, langsam und durchdringend"},
{"id":"mittel","name":"Bäume im 3. bis 5. Jahr","alter":[2,4],"schwelle":45,"kc":0.8,"menge":"40–60 Liter pro Baum"},
{"id":"alt","name":"Eingewachsene Bäume","alter":[5,999],"schwelle":80,"kc":0.9,"menge":"80–100 Liter pro Baum im Bereich der Kronentraufe, nur bei starker Dürre nötig"},
{"id":"beeren","name":"Beeren und Erdbeeren","pflanzen":"Himbeeren, Brombeeren, Ribisel, Stachelbeeren, Erdbeeren","schwelle":14,"kc":0.8,"menge":"10–15 Liter pro m², am Boden und nicht über die Blätter"},
{"id":"eiben","name":"Junge Eiben","pflanzen":"Eibenreihe","schwelle":20,"kc":0.7,"menge":"etwa 10 Liter pro Pflanze, keine Staunässe"},
{"id":"kraeuter","name":"Rosmarin und Thymian","pflanzen":"Die Minze braucht öfter Wasser","schwelle":40,"kc":0.5,"menge":"etwa 5 Liter pro Pflanze, dazwischen abtrocknen lassen"}
];
