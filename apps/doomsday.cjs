'use strict';

const SOURCES = Object.freeze({
  welt: 'lore/content/story/Kanon/index.md',
  radio: 'lore/content/story/Radio/index.md',
  maker: 'lore/content/story/Gruppen/Maker/index.md',
  retros: 'lore/content/story/Gruppen/Orden/retros.md',
  markt: 'lore/content/story/Orte/Handelsposten/Messingmarkt-9.md'
});

const PROFILES = {
  gedenken: {
    wert: 'Erinnerung und die Würde der Betroffenen haben Vorrang vor der Endzeitkulisse',
    bruecken: ['Wir nehmen uns Zeit für diesen Anlass und für die Menschen, an die er erinnert.', 'Erinnern heißt hier, Erfahrungen ernst zu nehmen und nicht zur Unterhaltung zu verkürzen.', 'Dieser Anlass verdient einen ruhigen Platz im Programm, ohne dramatische Effekte.'],
    fragen: ['Welche Form des öffentlichen Erinnerns empfindet ihr bei diesem Anlass als respektvoll?', 'Was sollte eine Sendung zu diesem Anlass vermitteln, ohne persönliche Erfahrungen einzufordern?', 'Welche verlässliche Quelle würdet ihr zum Vertiefen dieses Anlasses empfehlen?'],
    weiter: ['Wir lassen das Gesagte stehen und geben der nächsten Musik Raum.', 'Nach dieser Erinnerung folgt Musik, ohne sie als Pointe aufzulösen.', 'Wir bleiben im ruhigen Ton und gehen behutsam zur Musik über.'],
    hinweis: 'Würdevoll und sachlich moderieren. Keine Opferwitze, Leidvergleiche, Rollenspielnachrichten oder Gleichsetzung realer Menschen mit fiktionalen Gruppen; keine persönlichen Trauma-Erzählungen einfordern.',
    quellen: ['radio', 'welt'], sensibel: true
  },
  gesundheit: {
    wert: 'Aufklärung, Zugang zu Versorgung und respektvolles Zuhören sind der redaktionelle Anknüpfungspunkt',
    bruecken: ['Hier zählen verständliche Informationen und Respekt für unterschiedliche Erfahrungen, nicht schnelle Ratschläge.', 'Wir sprechen darüber ohne Diagnosen aus der Ferne und ohne Menschen auf eine Erkrankung zu reduzieren.', 'Dieser Anlass gibt Betroffenen und ihren Anliegen Raum, ohne Heilversprechen zu machen.'],
    fragen: ['Welche Art verständlicher Information wünscht ihr euch zu diesem Anlass?', 'Was hilft einer Radiosendung, über dieses Thema respektvoll zu sprechen?', 'Welche Frage zu diesem Anlass sollte eine qualifizierte Fachperson im Programm beantworten?'],
    weiter: ['Wir nehmen das Thema ernst und wechseln jetzt ohne Heilversprechen zur Musik.', 'Nach diesem Thema folgt Musik; sie ersetzt weder Beratung noch Behandlung.', 'Wir lassen Raum zum Zuhören und gehen ruhig in den nächsten Titel.'],
    hinweis: 'Keine Diagnose, Dosierung, Therapie- oder Ernährungsempfehlung. Medizinische Aussagen vor Ausstrahlung fachlich prüfen; fiktionale Versorgung niemals als reale Hilfe darstellen. Betroffene nicht stigmatisieren und keine Gesundheitsdaten abfragen.',
    quellen: ['radio', 'welt'], sensibel: true
  },
  religion: {
    wert: 'Rituale, kulturelle Vielfalt und persönliche Bedeutung können besprochen werden, ohne Glauben zur Endzeitparodie zu machen',
    bruecken: ['Für Menschen, die diesen Anlass begehen, kann er eine persönliche oder gemeinschaftliche Bedeutung haben.', 'Wir würdigen diese Tradition, ohne vorauszusetzen, dass alle im gleichen Glauben oder Brauch zu Hause sind.', 'Im Programm bleibt Platz für unterschiedliche Formen des Feierns und der Besinnung.'],
    fragen: ['Welche freiwillig geteilte Erinnerung verbindet ihr mit diesem Fest oder Brauch?', 'Welche Tradition dieses Anlasses möchtet ihr anderen erklären?', 'Was bedeutet euch dieser Anlass, auch wenn ihr ihn nicht selbst begeht?'],
    weiter: ['Mit Respekt für unterschiedliche Traditionen gehen wir in die nächste Musik.', 'Wir lassen die Bedeutung dieses Festes bei denen, die es feiern, und spielen weiter.', 'Nach diesem Blick auf den Brauch folgt Musik ohne religiöse Parodie.'],
    hinweis: 'Glaubensaussagen als Glaubensaussagen kennzeichnen; regionale und konfessionelle Unterschiede beachten. Keine Gleichsetzung mit dem fiktionalen Orden, keine Liturgie-Parodie und keine universelle Feiertagsgeltung behaupten.',
    quellen: ['radio'], sensibel: true
  },
  teilhabe: {
    wert: 'Teilhabe, Selbstbestimmung und faire Sichtbarkeit gehören in ein menschenzugewandtes Radioprogramm',
    bruecken: ['Wir hören auf die Anliegen der Menschen, um die es geht, statt stellvertretend über sie zu urteilen.', 'Dieser Anlass richtet den Blick auf Teilhabe im Alltag und darauf, wer tatsächlich zu Wort kommt.', 'Respekt beginnt auch am Mikrofon: mit genauer Sprache und ohne Schubladen.'],
    fragen: ['Welche Barriere im Alltag sollte eine Sendung zu diesem Anlass sichtbar machen?', 'Welche Perspektive fehlt euch bislang in Beiträgen zu diesem Thema?', 'Was würde eine respektvolle Berichterstattung zu diesem Anlass für euch ausmachen?'],
    weiter: ['Wir behalten diese Perspektive im Ohr und öffnen den Raum für die nächste Musik.', 'Mit diesem Gedanken zur Teilhabe spielen wir weiter.', 'Wir wechseln zur Musik, ohne das Anliegen mit einem Witz abzuräumen.'],
    hinweis: 'Selbstbezeichnungen respektieren; keine Fremdzuschreibungen, Diskriminierungswitze oder fiktionalen Fraktionsvergleiche. Keine unfreiwilligen Outings und keine privaten Erfahrungen voraussetzen.',
    quellen: ['radio'], sensibel: true
  },
  essen: {
    muster: /pizza|käse|spaghetti|bohne|schokol|kuchen|torte|brot|nudel|pasta|suppe|sushi|falafel|hummus|hamburger|sandwich|waffel|keks|cookie|donut|cupcake|praline|bonbon|süß|süss|dessert|eis\b|vanille|marzipan|makkaroni|lasagne|linguine|pudding|taco|nacho|pierogi|porridge|hafer|toast|gebäck|plätzchen|stollen|spekulatius|radies|frucht|früchte|apfel|banane|ananas|avocado|kokos|beere|melone|gurke|karotte|karfiol|tofu|vegan|vegetari|nuss|nüsse|erdnuss|salami|wurst|speck|grill|hähnchen|spiegelei|gefüllten eier|ernährung|lebensmittel|kochen|köche|ahornsirup|honig|senf|gewürz|salz|natron|picknick|fudge|kladdkaka/i,
    wert: 'Geschmack, Vorräte und gemeinsames Essen bieten einen konkreten Blick auf Alltagskultur',
    bruecken: ['Als fiktiven Gegenblick nehmen wir die Wasteland, in der lokale Versorgung und Tausch den Alltag prägen.', 'In unserer erfundenen Doomsday-Welt bleibt Essen auch eine Frage von Vorräten und Gemeinschaft.', 'Der fiktive Wasteland-Blick fragt weniger nach Luxus als danach, was Menschen miteinander teilen.'],
    fragen: ['Welche Zubereitung oder Erinnerung würdet ihr dazu mit an den Tisch bringen?', 'Was gehört für euch bei diesem kulinarischen Anlass unbedingt dazu?', 'Welche kleine Geschmackserinnerung verbindet ihr mit diesem Thema?'],
    weiter: ['Vom Tisch geht es zurück ans Mischpult und in den nächsten Titel.', 'Wir räumen den Teller ab, nicht die Stimmung: Jetzt kommt Musik.', 'Nach diesem kulinarischen Abstecher wird wieder aufgelegt.'],
    hinweis: 'Keine fiktiven Rezepte, Pflanzen oder Konservierungsmethoden als sichere reale Ernährungstipps empfehlen. Geschmack nicht zur Pflicht machen; Allergien, Lebenslagen und kulturelle Unterschiede respektieren.', quellen: ['welt']
  },
  getraenke: {
    muster: /kaffee|tee\b|kakao|milch|schorle|limonade|zitronensaft|bier|cocktail|champagner|prosecco|scotch|whisk|sangria|mai-tai|cosmopolitan|apfelwein|eierpunsch|trink/i,
    wert: 'Getränkerituale und die Verfügbarkeit von Wasser verbinden Genuss mit dem Alltag',
    bruecken: ['In der fiktiven Wasteland zählt sauberes Wasser zu den Ressourcen, die Macht und Alltag bestimmen.', 'Unser erfundener Doomsday-Gegenblick erinnert daran, dass selbst ein Getränk verlässliche Versorgung braucht.', 'Als Fiktion steht daneben die Wasteland, in der Wasser und Tausch zusammengehören.'],
    fragen: ['Welche alkoholfreie Variante oder persönliche Erinnerung passt für euch zu diesem Anlass?', 'Welches Getränkeritual verbindet ihr mit diesem Thema?', 'Mit wem würdet ihr bei diesem Anlass gern in Ruhe zusammensitzen?'],
    weiter: ['Wir stellen das Glas ab und drehen die Musik auf.', 'Vom Becher geht es zurück zum nächsten Titel.', 'Nach dieser Getränkepause übernimmt wieder die Musik.'],
    hinweis: 'Alkoholkonsum nicht anpreisen, besonders nicht gegenüber Minderjährigen. Keine gesundheitlichen Wirkungen oder fiktiven Wasseraufbereitungsverfahren empfehlen.', quellen: ['welt']
  },
  musik: {
    muster: /musik|music|rock|metalhead|jazz|blues|tango|square dance|tanz|tanzen|akkordeon|saxofon|gitarre|violine|cello|schallplatte|vinyl|soundcheck|oper|mariachi|beatles/i,
    wert: 'Musik, Klang und gemeinsame Hörmomente passen unmittelbar zur Kulturfunktion des Senders',
    bruecken: ['Im fiktiven Doomsday Radio halten Musik und menschliche Stimmen Kultur im Äther lebendig.', 'Unsere erfundene Wasteland hat nicht nur Warnmeldungen: Auch Musik bleibt Teil ihrer Kultur.', 'Als fiktiver Resonanzraum steht Doomsday Radio für Kultur und Erinnerungen zwischen den Störungen.'],
    fragen: ['Welchen passenden Titel würdet ihr dafür auflegen, und warum gerade diesen?', 'Welche Aufnahme oder Musikerinnerung gehört für euch zu diesem Anlass?', 'Welcher Klang würde diesen Anlass für euch am besten eröffnen?'],
    weiter: ['Genug gesprochen: Der nächste Titel bekommt jetzt den Kanal.', 'Vom Anlass geht es direkt ins Hören.', 'Die nächste Aufnahme übernimmt, wo unsere Worte aufhören.'],
    hinweis: 'Musikbezug konkret halten; keine erfundenen Auftritte oder Titel als Kanon ausgeben. Künstlerleistungen würdigen und Rechte vor einer tatsächlichen Ausstrahlung klären.', quellen: ['radio']
  },
  medien: {
    muster: /radio|funk|fernmeld|fernsehen|podcast|hörspiel|zuhör|morse|telefon|posttag|brief|grußkarte|hallo|kommunikation/i,
    wert: 'Übermittlung, Zuhören und verständliche Botschaften berühren den Kern des Senders',
    bruecken: ['In der fiktiven Welt verbindet Doomsday Radio Menschen durch Erinnerungen, Gerüchte und Warnungen.', 'Unser fiktiver Sender zeigt den Unterschied zwischen einer menschlichen Stimme und einem bloßen Systemsignal.', 'Als erfundener Gegenblick steht Doomsday Radio dafür, Kultur auch über unzuverlässige Verbindungen weiterzugeben.'],
    fragen: ['Welche Botschaft oder Stimme würdet ihr zu diesem Anlass gern wieder hören?', 'Was macht für euch eine Nachricht zu diesem Thema verständlich?', 'Welche Verbindung zu anderen Menschen verbindet ihr mit diesem Anlass?'],
    weiter: ['Die Verbindung steht: Wir senden den nächsten Titel.', 'Nach den Worten bekommt jetzt der Klang die Leitung.', 'Wir bleiben auf Empfang und wechseln zur Musik.'],
    hinweis: 'Keine erfundenen Hörerzuschriften, Reichweiten oder Notfallmeldungen behaupten. Fiktionale Warnungen klar markieren.', quellen: ['radio']
  },
  wissen: {
    muster: /buch|lesen|lies|literatur|autor|tolkien|poesie|dichter|bibliothek|archiv|museum|memoir|tagebuch|schreib|sprache|übersetz|wörterbuch|alphabet|satzzeichen|lettering|bildung|lehr|schule|studierend|wissenschaft|mathemat|fibonacci|pi-|tau-tag|mol\b|maße|gewichte|normen|punktes|und-zeichen/i,
    wert: 'Wissen bewahren, erklären und weitergeben passt zum Radio als Erinnerungsraum',
    bruecken: ['Im fiktiven Doomsday-Kanon ist der Sender eine Erinnerungsmaschine gegen den Verlust der Vorwelt.', 'Als Fiktion steht daneben eine Wasteland, in der Technik, Erinnerung und Mythos oft durcheinandergeraten.', 'Unser erfundener Sender hält Erinnerungen und Kultur hörbar, statt sie nur als Datenreste zu behandeln.'],
    fragen: ['Welches Werk, Wort oder Wissen würdet ihr zu diesem Anlass gern weitergeben?', 'Was habt ihr zu diesem Thema gelernt, das euch bis heute begleitet?', 'Welchen Fund würdet ihr für eine spätere Sendung zu diesem Anlass empfehlen?'],
    weiter: ['Wir behalten den Gedanken und schlagen musikalisch die nächste Seite auf.', 'Vom Wissen geht es jetzt zum Hören.', 'Nach diesem Fund bekommt der nächste Titel seinen Platz im Archiv der Ohren.'],
    hinweis: 'Zitate, Urheberschaft und Gemeinfreiheit getrennt prüfen. Keine verlorenen Vorweltwerke oder historischen Fakten erfinden.', quellen: ['welt', 'radio']
  },
  technik: {
    muster: /computer|webmaster|internet|daten|sicherheit|passwort|programmier|tabellenkalk|feststelltaste|maus\b|elektr|batterie|energie|erfinder|patent|ingenieur|kältetechnik|mikrowelle|verkehrsampel|leuchtreklame|roboter|technik|werkzeug|repar|klebeband|büroklammer|locher|checkliste|knopfes|nähmaschine|papierformat|bleistift|kugelschreiber|verpackung/i,
    wert: 'Funktionierende Geräte, Reparatur und geteiltes Wissen liefern einen handfesten Maker-Bezug',
    bruecken: ['Im fiktiven Maker-Alltag zählt, etwas am Laufen zu halten und damit anderen zu helfen.', 'Die erfundenen Maker teilen Werkhofbestände und schätzen Wissen, das anderen nützt.', 'Als Fiktion stehen daneben die Maker, für die funktionierende Improvisation mehr zählt als ein schöner Entwurf.'],
    fragen: ['Was habt ihr zu diesem Thema schon repariert, verbessert oder anderen erklärt?', 'Welcher einfache Handgriff zu diesem Thema sollte nicht verloren gehen?', 'Welches Gerät oder Werkzeug verbindet ihr mit diesem Anlass?'],
    weiter: ['Werkzeug zur Seite, Regler auf: Jetzt folgt Musik.', 'Von der Werkbank geht es zurück zum Mischpult.', 'Die nächste Musik läuft ohne weitere Schraubpause.'],
    hinweis: 'Keine gefährlichen Bau-, Elektro- oder Sicherheitsanweisungen aus der Fiktion ableiten. Maker-Bezug als Analogie, nicht als reale Fachautorität nutzen.', quellen: ['maker']
  },
  handel: {
    muster: /handel|einkauf|kauf|konsum|spar|geld|pfennig|finanz|buchhaltung|unternehmen|wirtschaft|auktions|börse|singles'|kunden/i,
    wert: 'Wert, Tausch und Abhängigkeiten lassen sich am fiktionalen Marktgeschehen spiegeln',
    bruecken: ['Im fiktiven Messingmarkt 9 gehören Teilelager und Auktionshof zur Infrastruktur des Handels.', 'Als erfundener Gegenblick bietet Messingmarkt 9 Werkzeuge, Schmiedearbeiten und einen Stillraum für Verhandlungen.', 'In unserer Fiktion zeigt Messingmarkt 9, dass Handel auch von Zugang zu Teilen und Informationen abhängt.'],
    fragen: ['Was gilt euch bei diesem Anlass als wertvoll, obwohl es keinen hohen Preis hat?', 'Welche Erfahrung mit fairem Tausch passt für euch zu diesem Thema?', 'Woran erkennt ihr bei diesem Thema ein faires Angebot?'],
    weiter: ['Der Markt schließt für einen Moment; die Musik öffnet.', 'Nach der Wertfrage zählt jetzt der nächste Klang.', 'Vom Verhandeln wechseln wir zum Zuhören.'],
    hinweis: 'Keine Anlageempfehlungen. Fiktionale Währungen nicht mit realem Leid oder realen Bevölkerungsgruppen vergleichen.', quellen: ['markt']
  },
  pflanzen: {
    muster: /pflanz|baum|bäume|bambus|wald|blume|gärten|garten|gärtner|saat|ernte|kompost|boden|laub|blätter|kaktus|tannenzapfen|kräuter|pilze|oliven|weihnachtsstern/i,
    wert: 'Wachstum, Saatgut und Pflege erlauben einen konkreten Blick auf Versorgung und Zukunft',
    bruecken: ['Die fiktiven Retros bewahren Saatgut in kleinen Beständen und setzen auf einfache Landwirtschaft.', 'Als erfundener Gegenblick steht die langsame Ernte der Retros für kleine, robuste Versorgung.', 'Im fiktiven Retro-Alltag werden Saatgutwissen, Vorräte und Handgriffe innerhalb der Gemeinschaft weitergegeben.'],
    fragen: ['Welche Pflanze oder welcher Ort verbindet euch persönlich mit diesem Anlass?', 'Was habt ihr zu diesem Thema über Pflege oder Geduld gelernt?', 'Welche Erfahrung mit Wachsen und Bewahren würdet ihr dazu teilen?'],
    weiter: ['Wir lassen den Gedanken wachsen und spielen den nächsten Titel.', 'Von der Erde geht es zurück in den Äther.', 'Nach diesem Blick ins Grüne folgt Musik.'],
    hinweis: 'Keine Bestimmungs-, Verzehr- oder Heilanweisungen für Pflanzen und Pilze. Die Ideologie der Retros ist Fiktion, kein reales Landwirtschaftsmodell oder Handlungsvorschlag.', quellen: ['retros']
  },
  umwelt: {
    muster: /umwelt|natur|ozean|meer|fluss|flüsse|wasser|dürre|wüst|ozon|luft|klima|wetter|wind|sonne|regen|schnee|wolke|berg|nachhalt|recycling|müll|abfall|plastik|tüte|tier|hund|katze|kätz|vogel|eule|krähe|papagei|bien|hummel|schmetter|insek|fisch|thunfisch|walhai|hai\b|delfin|rochen|oktopus|auster|quallen|schildkröt|krokodil|schlange|eidechs|frosch|salamander|pinguin|esel|maultier|pferd|schwein|giraff|elefant|löwen|tiger|leopard|gepard|gorilla|affe|primat|orang|lama|kamel|nashorn|eisbär|seelöw|otter|erdmänn|meerschwein|dinosaur|zoo|biologisch/i,
    wert: 'Lebensräume, Ressourcen und Aufmerksamkeit für die Umwelt passen zum verletzlichen Alltag der Wasteland',
    bruecken: ['Als Fiktion steht daneben die Wasteland mit beschädigten Lebensräumen und knappen Ressourcen.', 'Unser erfundener Doomsday-Gegenblick fragt danach, was von einer lebendigen Umwelt im Alltag wahrgenommen wird.', 'Im fiktiven Wasteland-Alltag gehören Wetter und Beobachtung der Umgebung zum morgendlichen Lagecheck.'],
    fragen: ['Welche Beobachtung draußen verbindet ihr mit diesem Anlass?', 'Was würdet ihr zu diesem Thema gern genauer kennenlernen oder bewahren?', 'Welcher Lebensraum fällt euch bei diesem Anlass zuerst ein?'],
    weiter: ['Wir nehmen diese Beobachtung mit und öffnen den nächsten Klangraum.', 'Vom Blick nach draußen geht es zurück zur Musik.', 'Nach diesem Umweltblick bleibt der Sender auf Empfang.'],
    hinweis: 'Keine erfundenen Arten oder Umweltkatastrophen als real darstellen. Keine Tierhaltungs-, Fütterungs- oder Rettungsanleitungen aus der Lore ableiten.', quellen: ['welt']
  },
  reisen: {
    muster: /reise|tourism|fernweh|wandern|fahrrad|auto|zug|verkehr|flug|luftfahrt|wright|seefahrer|kanu|leuchtturm|route|fogg|geograph|karten|geocach|schnitzeljagd/i,
    wert: 'Wege, Orientierung und verlässliche Verbindungen lassen sich mit dem begrenzten Funkraum spiegeln',
    bruecken: ['Im fiktiven Doomsday-Kanon hängt Radioempfang auch von Route, Höhe, Wetter und Relais ab.', 'Als Fiktion steht daneben eine Wasteland, deren Handelsposten und mobile Lager durch schwierige Wege verbunden sind.', 'Unser erfundener Sender erreicht nicht jeden Ort; eine Route entscheidet auch darüber, wer zuhören kann.'],
    fragen: ['Welche Strecke oder Reiseerinnerung passt für euch zu diesem Anlass?', 'Welche Verbindung würdet ihr zu diesem Thema gern zuverlässiger machen?', 'Was gibt euch unterwegs bei diesem Thema Orientierung?'],
    weiter: ['Wir setzen die musikalische Reise mit dem nächsten Titel fort.', 'Von der Route wechseln wir wieder auf unsere Frequenz.', 'Der nächste Titel begleitet uns ein Stück weiter.'],
    hinweis: 'Keine fiktionalen Routen als reale Reisetipps und keine Gewaltdarstellung als Vorbild. Geografie und regionale Geltung anhand der Sachquellen prüfen.', quellen: ['welt']
  },
  alltag: {
    muster: /sock|schuh|kleid|hut|krawatte|querbinder|bikini|handtuch|toiletten|putz|reinig|wasch|aufräum|räum|bett|schlaf|hängematte|erhol|faulpelz|muffel|einfachheit|boden-wisch|fußboden|zimmer|bügel|haushalt/i,
    wert: 'Unspektakuläre Routinen, Ruhe und brauchbare Dinge machen Alltag auch in der Fiktion greifbar',
    bruecken: ['Im fiktiven Wasteland-Alltag zählt ein trockener Schlafplatz mehr als Komfort.', 'Als erfundener Gegenblick zeigt der Maker-Alltag improvisierte Schlafplätze zwischen Werkhof und Gemeinschaft.', 'In unserer Fiktion hängt Alltag an einfachen Dingen wie Wärme, Werkzeug und einem brauchbaren Ruheplatz.'],
    fragen: ['Welche kleine Alltagsroutine passt für euch zu diesem Anlass?', 'Welcher unscheinbare Gegenstand macht euren Alltag bei diesem Thema leichter?', 'Was würdet ihr zu diesem Thema lieber bewahren als neu kaufen?'],
    weiter: ['Alltagspause beendet, die nächste Musik beginnt.', 'Wir lassen die Routine kurz ruhen und hören weiter.', 'Von den kleinen Dingen geht es zum nächsten großen Klang.'],
    hinweis: 'Keine fiktiven Hygieneverfahren als reale Empfehlung. Lebenslagen nicht bewerten; Ruhe, Wohnraum und Ausstattung sind nicht für alle gleich verfügbar.', quellen: ['welt', 'maker']
  },
  spiel: {
    muster: /spiel|game|schach|sudoku|rätsel|puzzle|kreuzwort|jo-jo|karussell|achterbahn|origami|papierflieger|schere-stein|malbuch|aquarell|kamera|foto|kunst|design|schauspiel|film|drehbuch|zauber|feen|fiction|star-wars|star-trek|hobbit|doctor-who|frankenstein|spider-man|micky|donald|garfield|wunderland|hutmacher|yoda|geek|towel|festivus|halloween|comic|krümelmonster|teddy|kuscheltier|schneekugel|seifenblas|sand|matsch/i,
    wert: 'Spiel, Gestaltung und Fantasie zeigen Kultur jenseits reiner Überlebenslogik',
    bruecken: ['In der fiktiven Wasteland feiern Menschen noch, machen Witze und erfinden Mythen.', 'Unser erfundener Doomsday-Gegenblick lässt auch einer kaputten Welt Raum für Kultur und Fantasie.', 'Als Fiktion erinnert die Wasteland daran, dass Menschen mehr tun als nur den nächsten Tag überstehen.'],
    fragen: ['Welche Spielidee, Szene oder Gestaltung verbindet ihr mit diesem Anlass?', 'Was würdet ihr zu diesem Thema gern mit anderen ausprobieren?', 'Welche Erinnerung an Fantasie oder gemeinsames Spielen passt für euch dazu?'],
    weiter: ['Die Fantasie bleibt an, die nächste Musik startet.', 'Vom Spiel wechseln wir an die Plattenteller.', 'Nach diesem kleinen Kulturraum öffnet sich der nächste Titel.'],
    hinweis: 'Andere fiktionale Universen nicht in den Doomsday-Kanon übernehmen. Keine erfundenen Crossover-Ereignisse behaupten; Spaß nicht auf Kosten anderer machen.', quellen: ['welt']
  },
  miteinander: {
    muster: /freund|familie|verwandt|nachbar|liebe|kuss|kuschel|umarm|kompliment|dank|höflich|freundlich|mitgefühl|teilens|zivilcourage|solidar|ehrenamt|freiwillig|wohltät|zusammenarbeit|öffentlichen dienst|arbeitnehmer|produktiv|talent|ideen|freude|glück|introvert|einsam|söhne|töchter|jugend|kinder|senior|älter|frauen|männer/i,
    wert: 'Gemeinschaft, Zuhören und gegenseitige Unterstützung bringen den menschlichen Teil des Senders nach vorn',
    bruecken: ['Im fiktiven Maker-Alltag verbinden Werkfamilien und Crews gemeinsame Arbeit mit gegenseitiger Unterstützung.', 'Als erfundener Gegenblick steht Doomsday Radio für Kontakt zwischen Menschen, die nicht automatisch einer Meinung sind.', 'Unsere fiktive Radiowelt bewahrt Kultur durch menschliche Stimmen statt durch bloße Systemansagen.'],
    fragen: ['Welche kleine Begegnung verbindet ihr mit diesem Anlass?', 'Welche freiwillige Geste passt für euch zu diesem Thema?', 'Wem würdet ihr zu diesem Anlass gern etwas Nettes sagen, ohne Namen öffentlich nennen zu müssen?'],
    weiter: ['Wir nehmen diesen menschlichen Moment mit in die nächste Musik.', 'Nach dem Zuhören bekommt nun die Musik Raum.', 'Von Mensch zu Mensch geht es weiter mit dem nächsten Titel.'],
    hinweis: 'Keine Nähe oder persönliche Offenlegung verlangen. Unterschiedliche Familienformen und Lebenslagen respektieren; keine erfundenen Hörerberichte.', quellen: ['radio', 'maker']
  },
  kalender: {
    muster: /neujahr|silvester|schaltjahr|zeit|jahres|kalender|frühling|sommer|herbst|winter|astronom|asteroid|mond|ufo|unendlich|vergessen|fehler|änderung|letzter minute|entscheide|prokrastination|leben|denk|frustration|witz|wortspiel|silly|verrückt/i,
    wert: 'Zeitgefühl, Neuanfang und ungewöhnliche Perspektiven liefern einen erzählerischen Tagesanker',
    bruecken: ['Im fiktiven Doomsday-Kanon verbindet das Radio Erinnerungen an die Vorwelt mit einer gemeinsamen Gegenwart.', 'Als Fiktion steht daneben eine Wasteland, in der Gewohnheiten und kleine Rituale weiterbestehen.', 'Unser erfundener Sender hält Zeit und Erinnerungen hörbar, auch wenn die Welt keine verlässliche Ordnung bietet.'],
    fragen: ['Welche Gewohnheit oder Erinnerung verbindet ihr mit diesem Anlass?', 'Welche Perspektive auf diesen Anlass überrascht euch?', 'Was würdet ihr zu diesem Anlass gern festhalten oder neu beginnen?'],
    weiter: ['Wir nehmen diesen Tagesgedanken mit und spielen weiter.', 'Die Uhr läuft, der nächste Titel auch.', 'Nach dem Blick auf diesen Anlass zählt jetzt die nächste Musikminute.'],
    hinweis: 'Keine astronomischen Vorhersagen, historischen Daten oder kanonischen Festtraditionen erfinden. Ungewöhnliche Anlässe nicht automatisch als offiziellen Feiertag bezeichnen.', quellen: ['welt', 'radio']
  },
  bewegung: {
    wert: 'Bewegung, Geschicklichkeit und freiwilliges gemeinsames Ausprobieren bringen Abwechslung ins Tagesprogramm',
    bruecken: ['Als Fiktion steht daneben eine Wasteland, in der Menschen auch nach dem Zusammenbruch noch Kultur und gemeinsame Rituale pflegen.', 'Unser erfundener Doomsday-Gegenblick lässt neben dem harten Alltag Platz für spielerische Momente.', 'In der fiktiven Radiowelt bleiben Menschen mehr als ihre Überlebensaufgaben: Sie haben auch eigene Interessen und Rituale.'],
    fragen: ['Welche Erinnerung an Bewegung oder Geschicklichkeit passt für euch zu diesem Anlass?', 'Was macht diesen Anlass für euch zu einer Gelegenheit für gemeinsames Ausprobieren?', 'Welche passende Aktivität würdet ihr gern kennenlernen, ohne Leistungsdruck?'],
    weiter: ['Nach der Bewegung kommt jetzt Rhythmus aus den Lautsprechern.', 'Wir wechseln von der Geschicklichkeit zum nächsten Klang.', 'Für die nächste Musik muss niemand eine Bestzeit erreichen.'],
    hinweis: 'Keine Trainings-, Gesundheits- oder Risikoempfehlungen. Teilnahme freiwillig denken; körperliche Möglichkeiten sind unterschiedlich. Keine Endzeitgefahr als realen Sport inszenieren.', quellen: ['welt']
  },
  stil: {
    wert: 'Gestaltung, Ausdruck und persönliche Vorlieben lassen sich als Alltagskultur besprechen',
    bruecken: ['Im fiktiven Doomsday-Kanon kann Anerkennung auch aus Stil und Eigenbauten entstehen.', 'Als erfundener Gegenblick zeigt die Wasteland, dass persönlicher Ausdruck nicht mit altem Luxus verschwinden muss.', 'Unsere fiktive Radiowelt lässt Menschen nicht nur funktionieren: Auch ihre Eigenheiten bleiben sichtbar.'],
    fragen: ['Welche Farbe, Form oder persönliche Gestaltung verbindet ihr mit diesem Anlass?', 'Was würdet ihr bei diesem Thema gern nach eurem eigenen Geschmack gestalten?', 'Welche kleine Eigenheit macht diesen Anlass für euch interessant?'],
    weiter: ['Die Gestaltung bleibt eure, den nächsten Klang liefern wir.', 'Vom sichtbaren Ausdruck geht es jetzt zum hörbaren.', 'Nach diesem Blick auf Stil wird wieder Musik aufgelegt.'],
    hinweis: 'Aussehen und Körper nicht bewerten; keine Schönheitsnormen oder Geschlechterrollen vorgeben. Fiktive Statuslogik nicht als reale soziale Regel behandeln.', quellen: ['welt']
  },
  forschung: {
    wert: 'Beobachtung, Messung und überprüfbares Wissen lassen sich gegen bloße Mythen abgrenzen',
    bruecken: ['Im fiktiven Doomsday-Kanon werden bekannte Technik und Beobachtungen oft falsch gedeutet und zu Mythen.', 'Als erfundener Gegenblick steht die Wasteland für eine Welt, in der Beobachtung und Deutung nicht immer zusammenpassen.', 'Unser fiktiver Sender ist ein Erinnerungsraum, aber kein Ersatz für überprüfbares wissenschaftliches Wissen.'],
    fragen: ['Welche überprüfbare Entdeckung oder offene Frage verbindet ihr mit diesem Anlass?', 'Was würdet ihr zu diesem Thema gern verständlich erklärt bekommen?', 'Welche Beobachtung hat euch bei diesem Thema neugierig gemacht?'],
    weiter: ['Die Frage bleibt offen, die nächste Musik beginnt.', 'Von der Beobachtung gehen wir zurück zum Hören.', 'Nach diesem Blick auf Wissen übernimmt der nächste Titel.'],
    hinweis: 'Fiktionale Weltphysik und reale Wissenschaft strikt trennen. Keine Spekulation als Entdeckung, keine UFO-Sichtung als Beweis und keine Messzahl ohne Sachquelle ausgeben.', quellen: ['welt']
  },
  kultur: {
    wert: 'Der konkrete Anlass kann als Erinnerung an Alltagskultur im menschlichen Radioprogramm stehen',
    bruecken: ['Als fiktiven Rahmen nehmen wir Doomsday Radio, das Erinnerungen und Kultur im Äther lebendig hält.', 'Unser erfundener Sender bewahrt einen Blick auf die Vorwelt, ohne deren Geschichte umzuschreiben.', 'In der fiktiven Wasteland bleibt Kultur lebendig, auch wenn die gemeinsame Ordnung beschädigt ist.'],
    fragen: ['Welche Erinnerung oder Frage möchtet ihr zu diesem konkreten Anlass teilen?', 'Welche Perspektive sollte eine Sendung zu diesem Anlass noch aufnehmen?', 'Was würdet ihr zu diesem Anlass gern aus einer verlässlichen Quelle erfahren?'],
    weiter: ['Nach diesem Tagesanlass bekommt die nächste Musik Raum.', 'Wir nehmen die Frage mit und kehren zur Musik zurück.', 'Vom Kalender geht es wieder in den nächsten Titel.'],
    hinweis: 'Konservativer Kulturbezug ohne zusätzliche Kanonbehauptung. Anlass vor der Sendung einzeln prüfen; keine offizielle Anerkennung oder historische Details ergänzen.', quellen: ['radio']
  }
};

const OVERRIDES = {
  'Public Domain Day – Tag der Gemeinfreiheit': { profil: 'wissen', frage: 'Welches gemeinfreie Werk würdet ihr gern neu entdecken oder für eine Sendung aufbereiten?', hinweis: 'Gemeinfreiheit ist rechtsordnungsabhängig; Übersetzungen, Bearbeitungen und Aufnahmen können weiter geschützt sein. Vor Ausstrahlung konkret prüfen.' },
  'Welt-Braille-Tag': { profil: 'teilhabe', frage: 'Wie können Radio und ergänzende Texte Informationen zugänglicher machen, ohne Brailleschrift als ersetzt darzustellen?' },
  'Internationaler Tag der Pressefreiheit': { profil: 'teilhabe', frage: 'Woran erkennt ihr unabhängige Berichterstattung, und wie prüft ihr ihre Quellen?' },
  'Internationaler Tag der Archive': { profil: 'wissen', frage: 'Welche Alltagsaufnahme oder welches Dokument sollte für kommende Generationen erhalten bleiben?' },
  'Tag der Gemeinnützigkeit': { profil: 'miteinander' },
  'Chinesisches Neujahr – Frühlingsfest': { profil: 'religion', frage: 'Welche Tradition des Frühlingsfestes möchtet ihr freiwillig mit anderen teilen?', hinweis: 'Als kulturelles Fest einordnen, nicht pauschal als Religion. Andere asiatische Neujahrstraditionen nicht gleichsetzen; den regionalen Kalender beachten.' },
  'Chinesisches Laternenfest': { profil: 'religion', frage: 'Welche Erinnerung an Laternen, Rätsel oder gemeinsames Essen verbindet ihr mit diesem Fest?', hinweis: 'Als kulturelles Fest einordnen; keine erfundenen Laternenrituale der Wasteland hinzufügen und keine fremden Traditionen vereinheitlichen.' }
};

const EXTRA_TITLES = {
  essen: ['Tag der Aprikose', 'Tag des Bagels', 'Internationaler Tag der scharfen Gerichte', 'Tag der italienischen Küche', 'Welt-Quark-Tag', 'Tag des Popcorns', 'Tag der scharfen Saucen', 'National Pie Day', 'Tag der Maischips', 'Tag des Croissants', 'Welt-Nutella-Tag', 'Tag des Frozen Yogurt', 'Tag der Mandel', 'Tag der Muffins', 'Tag der Tortilla-Chips', 'Tag der Pistazie', 'Tag der Snacks', 'Tag der Tiefkühlkost', 'Tag der Frühstücksflocken', 'Tag der Fleischbällchen', 'Milky-Way-Tag', 'Tag der Kartoffelchips', 'Tag der Artischockenherzen', 'Europäischer Tag des handwerklich hergestellten Speiseeises', 'Tag des Spinats', 'Internationaler Tag der essbaren Bücher', 'Tag der frischen Tomaten', 'Lakritztag', 'Knoblauch-Tag', 'Tag der Jelly Beans', 'Tag der Brezel', 'Iss-was-Du-willst-Tag', 'Tag des Devil’s Food Cake', 'Tag der Gummiwürmer', 'Tag des Junkfoods', 'Tag des Studentenfutters', 'Tag des gefüllten Baguettes', 'Tag der Guacamole', 'Tag der Zimtschnecke', "Tag der M&M's", 'Tag des Kürbisses', 'Tag des Parfaits', 'Tag der Dominosteine', 'Tag des Brownies', 'Tag der Zuckerstange'],
  getraenke: ['Tag des Koffeins', 'Welttag der Barkeeper', 'Tag des Absinths', 'Nationaler Tag des Tees in Großbritannien', 'Welttag des Smoothies', 'Tag des Cappuccinos'],
  musik: ['Internationaler Depeche-Mode-Tag', 'Internationaler Bob-Marley-Tag', 'Internationaler Dudelsack-Tag', 'Fête de la Musique'],
  wissen: ['Tag der Handschrift', 'Tag der familiären Leseförderung', 'Welttag der Lesezeichen', 'Erzähl-ein-Märchen-Tag', 'Tag des Kalevala und der finnischen Kultur', 'Dr. Seuss Day', 'Tag der Grammatik', 'Weltgeschichtentag', 'Tag des Bunsenbrenners', 'Welttag des geistigen Eigentums', 'Welttag für den Kompetenzerwerb junger Menschen', 'Tag des Mols', 'Erzähle-eine-Geschichte-Tag in Großbritannien', 'Welttag des audiovisuellen Erbes', 'Tag der öffentlichen Bücherschränke', 'Welttag der Information über Entwicklungsfragen'],
  forschung: ['Tag der Fossilien und alten Steine', 'Welttag der Logik', 'Darwin-Tag', 'Pluto-Tag', 'Welttag der Gletscher', 'Welttag der Meteorologie', 'Internationaler Tag der bemannten Raumfahrt', 'Welttag der Quanten', 'Tag der Evolution'],
  technik: ['Tag der Aufkleber', 'Tag der Innovation', 'Welt-Backup-Tag', 'Internationaler Tag des Taschenrechners', '404-Tag', 'Tag des Radiergummis', 'Tag des Reißverschlusses', 'Internationaler Tag des Knotenbindens'],
  pflanzen: ['Tag der Floristik', 'Tag der Orchidee', 'International Sunflower Guerrilla Gardening Day', 'Tag der Erde', 'Europäischer Tag der Parke'],
  umwelt: ['Internationaler Zebra-Tag', 'Welttag der Feuchtgebiete', 'Tag des Igels', 'Tag des Pandas', 'Welttag der Frösche', 'Internationaler Tag der Biber', 'Internationaler Tag der Flamingos', 'Tag des Wolfes', 'Tag der Haie', 'Tag des Mopses'],
  reisen: ['Tag der ersten Ballonfahrt', 'Weltgästeführertag', 'Tag des Tauchboots', 'Tag der günstigen Flüge'],
  alltag: ['Tag des Schaumbads', 'Schaff-Ordnung-in-Deiner-Wohnung-Tag', 'Tag des Nichtstuns', 'Internationaler Jogginghosentag', 'Tag der Alltagsflucht', 'Tag der alten Dinge', 'Single-Tasking-Tag', 'Tag der Ohrenschützer', 'Keine-Hausarbeit-Tag', 'Ehrentag der Antiquitäten', 'Tag des Wäscheaufhängens', 'Tag des Strandkorbs', 'Weltbummeltag', 'Tag der Workaholics', 'Welttag der Städte', 'Welttag der Stadtplanung'],
  handel: ['Weltverbrauchertag', 'Tag der Tante-Emma-Laden-Besitzer', 'Tag der Unternehmerinnen', 'Welttag der Industrialisierung Afrikas'],
  stil: ['Tag des Punktmusters', 'Tag der Wimpern', 'Tag der Doppelgänger', 'Fashion Revolution Day', 'Welttag der Rothaarigen', 'Tag der Farbe Pink', 'Internationaler Tag des Body Piercing'],
  bewegung: ['Drachen-steigen-lassen-Tag', 'Mach-einen-Spaziergang-im-Park-Tag', 'Welttischtennistag', 'Internationaler Tag des Axtwerfens', 'Internationaler Bade-Tag', 'Internationaler Tag des Yoga', 'Geh-Skateboarden-Tag', 'Schwimm-eine-Runde-Tag', 'Tag des Stelzenlaufens', 'Wackel-mit-den-Zehen-Tag'],
  spiel: ['Weltschafkopftag', 'Tag des Quietscheentchens', 'Winnie-Puuh-Tag', 'Internationaler LEGO-Tag', 'Internationaler Pokémon-Tag', 'Tag der Barbie-Puppe', 'Super-Mario-Tag', 'Welttag des Theaters', 'First Contact Day', 'Tag des Einhorns', 'Scrabble-Tag', 'Mutter-Gans-Tag', 'Sherlock-Holmes-Tag', 'Bloomsday', 'Internationaler Sprich-wie-ein-Pirat-Tag', 'Internationaler Tag der Modelleisenbahn'],
  miteinander: ['Weltknuddeltag', 'Tag der Ehepartner', 'Galentine’s Day', 'Valentinstag', 'Ehrentag der Singles', 'Tag der spontanen Nettigkeiten', 'Welttag der Pfadfinder – World Thinking Day', 'Welttag der Nichtregierungsorganisationen', 'Bachelor’s Day – Schalttags-Heiratsbrauch', 'Tag der Geschwister', 'Tag der Ehrlichkeit', 'Welttag der Kreativität und Innovation', 'Welttag der kulturellen Vielfalt für Dialog und Entwicklung'],
  medien: ['Welt-Emoji-Tag', 'Tag des Bloggens'],
  kalender: ['Welttag des herzhaften Lachens', 'Gegenteiltag', 'Schalttag', 'Tag der peinlichen Momente', 'Lass-uns-lachen-Tag', 'Erfinde-Deinen-eigenen-Feiertag-Tag', 'Welt-Party-Tag', 'Trainiere-dein-Gedächtnis-Tag'],
  gedenken: ['Deutsch-Französischer Tag', 'Internationaler Tag gegen weibliche Genitalverstümmelung', 'Internationaler Tag der Aufklärung über Minengefahr', 'Internationaler Tag der Gerechtigkeit', 'Dach-über-dem-Kopf-Tag', 'Bonfire Night – Guy-Fawkes-Nacht'],
  gesundheit: ['Internationaler Tag des Feuerlöschers', 'Europäischer Tag des Notrufs 112', 'Tag des Kondoms', 'Europäischer Tag der Logopädie'],
  teilhabe: ['Welttag der sozialen Gerechtigkeit', 'Internationaler Tag der trans Sichtbarkeit', 'Internationaler Linkshändertag', 'Blue Beanie Day']
};

const EXACT_PROFILES = new Map();
for (const [profil, titles] of Object.entries(EXTRA_TITLES)) {
  for (const title of titles) {
    if (EXACT_PROFILES.has(title)) throw new Error(`Doppelte Titelregel: ${title}`);
    EXACT_PROFILES.set(title, profil);
  }
}

const MEMORIAL = /gedenk|holocaust|shoah|auschwitz|nationalsozial|völkermord|genozid|opfer|sklav|folter|krieg|terror|hiroshima|nagasaki|pogrom|verstorben|verschwunden|remembrance|patriot day|palästin|mandela|martin.luther.king|todesstrafe|frieden|gewalt|menschenhandel|flüchtling|migrant|vertrieben|korruption|menschenrecht|armut|hunger|wohnungslos|ohne wohnung|minengefahr|genitalverstümmel|misshandlung|katastroph|kernwaffen|demokratie|europatag|deutschen einheit|vereinten nationen|humanitä|indigen|navajo|verbrechen|rotkreuz/i;
const HEALTH = /gesund|krank|krebs|tumor|diabet|aids|hiv|hepatitis|lupus|hyperton|schlaganfall|epileps|rheuma|osteopor|psoriasis|sepsis|tollwut|alzheimer|sichelzell|anämie|suizid|trauma|belastungsstörung|hospiz|patient|pflege\b|pflegearbeit|pflegend|apothek|medizin|therap|blutspend|hebamm|geburtsfistel|menopause|hygiene|händewasch|handwasch|handhygiene|epidem|prävention|ertrinken|rettung|feuerwehr|nicht.?rauch|drogen|\bsucht\b|suchtstoff|diät|sonnencreme|zahn|kopfschmerz|albinismus|lebra|tuberkulose|malaria|parkinson|asthma|hämophil|down.syndrom|autismus|autistic|psychisch|lungenkrebs|lungenerkrank|weltherztag|herz-kreislauf|herzerkrank|gehirn|geisteskrank|erste.hilfe/i;
const RELIGION = /religi|christ|kirch|kathol|evangel|glaub|heilig|epiphan|könige|mariä|reformation|allerheiligen|allerseelen|totensonntag|totentag|tag der toten|muertos|weihnacht|nikolaus|martinstag|advent|ostern|oster|pfingst|fronleichnam|aschermittwoch|palmsonntag|gründonnerstag|karfreitag|buß|bettag|fastnacht|fasten|rosenmontag|karneval|chanukka|judent|jüdisch|islam|moschee|ramadan|buddh|hindu|vesakh|diwali/i;
const INCLUSION = /behinder|barrierefrei|braille|gebärden|sehbehind|weißen stock|homo|bi-,|transphob|transgender|trans sichtbarkeit|intersex|coming out|bisex|gleichstellung|gleichberechtig|frauenrecht|mädchentag|kinderrecht|kinderarbeit|toleranz|rassism|diskrimin|menschenwürd|be someone/i;

function selectionForEvent(event) {
  if (!event || typeof event.titel !== 'string' || !event.titel.trim() || typeof event.beschreibung !== 'string' || !event.beschreibung.trim()) {
    throw new TypeError('Ein Ereignis benötigt nichtleere deutsche Felder titel und beschreibung.');
  }
  const text = `${event.titel} ${event.beschreibung} ${event.einordnung || ''}`;
  if (MEMORIAL.test(text)) return { profil: 'gedenken', grund: 'Schutzregel: Geschichte, Gedenken oder gesellschaftliche Verantwortung' };
  if (HEALTH.test(text)) return { profil: 'gesundheit', grund: 'Schutzregel: Gesundheit oder Versorgung' };
  if (INCLUSION.test(text)) return { profil: 'teilhabe', grund: 'Schutzregel: Teilhabe und Selbstbestimmung' };
  const override = OVERRIDES[event.titel];
  if (override) return { ...override, grund: 'Gezielte Titelüberschreibung' };
  if (RELIGION.test(text)) return { profil: 'religion', grund: 'Schutzregel: Religion oder Brauchtum' };
  if (EXACT_PROFILES.has(event.titel)) return { profil: EXACT_PROFILES.get(event.titel), grund: 'Explizite redaktionelle Titelliste' };
  for (const [profil, config] of Object.entries(PROFILES)) {
    if (config.muster?.test(event.titel)) return { profil, grund: `Titelregel: ${config.muster.source}` };
  }
  return { profil: 'kultur', grund: 'Konservativer Rückfall ohne spezifische Kanonbehauptung' };
}

function variantFor(title) {
  let hash = 0;
  for (const character of title) hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  return hash % 3;
}

function doomsdayForEvent(event) {
  const selection = selectionForEvent(event);
  const profile = PROFILES[selection.profil];
  const variant = variantFor(event.titel);
  const description = [...new Intl.Segmenter('de', { granularity: 'sentence' }).segment(event.beschreibung)][0].segment.trim();
  const startsWithVerb = /^(Feiert|Macht|Erinnert|Würdigt|Widmet|Wirbt|Fördert|Informiert|Regt|Bietet|Markiert|Thematisiert|Lenkt|Ermuntert|Unterstützt|Stellt|Betont|Gedenkt|Fordert|Greift|Pflegt|Spielt|Beginnt|Lädt|Zeigt|Bezeichnet|Ehrt|Schließt|Bereitet|Verbindet|Will|Bringt|Verweist|Eröffnet)\b/.test(description);
  const spokenDescription = startsWithVerb ? `Dieser Anlass ${description[0].toLocaleLowerCase('de')}${description.slice(1)}` : description;
  const introductions = ['Unser heutiger Kalenderanlass heißt', 'Heute richten wir den Blick auf', 'Im Kalender steht heute'];
  const factual = `${introductions[variant]} „${event.titel}“: ${spokenDescription}${/[.!?]$/.test(spokenDescription) ? '' : '.'}`;
  const question = selection.frage || `Mit Blick auf „${event.titel}“: ${profile.fragen[variant]}`;
  const sourceKeys = profile.quellen;
  const boundary = profile.sensibel
    ? 'Nur interner Lore-Rahmen: das Radio als Raum für menschliche Stimmen; der reale Anlass wird nicht in die Fiktion verlegt.'
    : 'Die Lore-Verknüpfung ist ein fiktiver Vergleich, keine historische Aussage über diesen Anlass.';
  return {
    relevanz: `„${event.titel}“: ${profile.wert}. ${boundary}`,
    moderation: `${factual} ${profile.bruecken[variant]}`,
    hoererfrage: question,
    ueberleitung: `Nach „${event.titel}“: ${profile.weiter[variant]}`,
    redaktionshinweis: `${selection.hinweis || profile.hinweis} Sachangaben und Geltungsbereich ausschließlich anhand der bestehenden Ereignisquellen prüfen. Auswahl: ${selection.profil}.`,
    lore_bezug: sourceKeys.map(key => SOURCES[key])
  };
}

module.exports = { SOURCES, PROFILES, OVERRIDES, EXTRA_TITLES, selectionForEvent, variantFor, doomsdayForEvent };