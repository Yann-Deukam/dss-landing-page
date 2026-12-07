import type { Dictionary } from './en'

export const de: Dictionary = {
  meta: {
    siteName: 'DSS Deutsche SprachSchule',
    shortName: 'DSS',
    tagline: 'Deutsch, Ausbildung und Studium – von Douala nach Deutschland.',
    localeName: 'Deutsch',
    localeShort: 'DE',
  },

  nav: {
    home: 'Start',
    about: 'Über uns',
    offers: 'Angebote',
    courses: 'Deutschkurse',
    ausbildung: 'Ausbildung',
    studium: 'Studium',
    health: 'Gesundheitsberufe',
    visa: 'Visum & Ankunft',
    stories: 'Erfolgsgeschichten',
    blog: 'Journal',
    contact: 'Kontakt',
    cars: 'DSS Car',
    cta: 'Beratung buchen',
    menu: 'Menü',
    close: 'Schließen',
    language: 'Sprache',
  },

  common: {
    learnMore: 'Mehr erfahren',
    readMore: 'Weiterlesen',
    allProgrammes: 'Alle Angebote',
    viewAll: 'Alle ansehen',
    backHome: 'Zur Startseite',
    comingSoon: 'Demnächst',
    soon: 'Bald',
    whatsapp: 'WhatsApp',
    email: 'E-Mail',
    phone: 'Telefon',
    hours: 'Öffnungszeiten',
    address: 'Adresse',
    send: 'Nachricht senden',
    sending: 'Wird gesendet…',
    sent: 'Danke – wir melden uns in Kürze.',
    formError: 'Das hat nicht geklappt. Bitte erneut versuchen oder direkt schreiben.',
    required: 'Pflichtfeld',
    optional: 'optional',
    apply: 'Jetzt bewerben',
    start: 'Jetzt starten',
    since: 'Seit 2014',
    scroll: 'Scrollen',
    next: 'Weiter',
    previous: 'Zurück',
    slide: 'Bild',
    of: 'von',
    loading: 'Wird geladen',
    retry: 'Erneut versuchen',
    somethingWentWrong: 'Etwas ist schiefgelaufen',
    chatTitle: 'DSS Assistent',
    chatIntro:
      'Fragen Sie nach Kursen, Visum, Kosten oder der Ankunft in Deutschland. Ich antworte ausschließlich aus den Inhalten dieser Website.',
    chatPlaceholder: 'Ihre Frage…',
    chatSend: 'Senden',
    chatThinking: 'Ich schaue nach…',
    chatSources: 'Grundlage',
    chatFallback:
      'Dazu steht auf der Website noch nichts. Schreiben Sie an Kontakt.deutschesprache@gmail.com oder per WhatsApp – ein Mensch antwortet.',
    chatDisclaimer: 'Antworten stammen aus DSS-Inhalten. Verbindliche Beratung gibt es im Gespräch.',
    chatSuggestions: [
      'Welches Deutschniveau brauche ich für eine Ausbildung?',
      'Was deckt das Vorfinanzierungsprogramm ab?',
      'Wie lange dauert das Visumverfahren?',
    ],
  },

  home: {
    seo: {
      title: 'DSS – Deutsch lernen. In Deutschland ankommen.',
      description:
        'Deutschkurse A1–C2, Ausbildung und Studienplatzvermittlung, Visumbegleitung und Ankunftshilfe aus Douala, Kamerun. 5.000+ Teilnehmende, 10+ Jahre, ein Team an Ihrer Seite.',
    },
    hero: {
      slides: [
        {
          kicker: 'Deutsche Sprachschule · Douala & online',
          title: 'Ihr Weg nach Deutschland',
          accent: 'beginnt mit einem Satz.',
          body: 'Wir unterrichten die Sprache und begleiten Sie durch Ausbildung, Studium und Visum – bis Sie in Deutschland auf eigenen Füßen stehen.',
          cta: 'Bewerbung starten',
          href: '/contact',
          image: '/images/hero-classroom.jpg',
          alt: 'Ein Deutschkurs der DSS in Douala, die Lehrkraft schreibt an der Tafel',
        },
        {
          kicker: 'A1 bis C2 · Goethe-orientiert',
          title: 'Zuerst die Sprache.',
          accent: 'Dann die Karriere.',
          body: 'Acht Wochen pro Niveau, kleine Gruppen und Prüfungsvorbereitung, die genau dem entspricht, was Goethe und telc abfragen.',
          cta: 'Niveaus ansehen',
          href: '/courses',
          image: '/images/hero-learning.jpg',
          alt: 'Teilnehmende arbeiten gemeinsam in einem Deutsch-Arbeitsbuch',
        },
        {
          kicker: 'Ein Team, zwei Länder',
          title: 'Wir bleiben, bis Sie',
          accent: 'angekommen sind.',
          body: 'Anmeldung, Bankkonto, Krankenversicherung, Zimmer. Unsere Berater in Douala und Deutschland begleiten die ersten Monate.',
          cta: 'Uns kennenlernen',
          href: '/about',
          image: '/images/hero-arrival.jpg',
          alt: 'Eine Teilnehmerin kommt mit Koffer am deutschen Bahnhof an',
        },
      ],
      statsLabel: 'DSS in Zahlen',
      scrollCue: 'Zum Entdecken scrollen',
    },
    stats: [
      { value: '5.000+', label: 'Vermittelte Teilnehmende', note: 'seit 2014' },
      { value: '10+', label: 'Jahre Erfahrung', note: 'Douala & Deutschland' },
      { value: '30+', label: 'Nationalitäten', note: 'ein Klassenzimmer' },
      { value: 'A1–C2', label: 'Alle Niveaus', note: 'Goethe-orientiert' },
    ],
    intro: {
      eyebrow: 'Wer wir sind',
      title: 'Eine Sprachschule, die sich verhält',
      accent: 'wie Familie im Ausland.',
      body: [
        'Die DSS Deutsche SprachSchule macht seit über zehn Jahren eine Sache: Menschen aus Kamerun und ganz Westafrika in deutsche Klassenzimmer, Ausbildungsbetriebe und Hörsäle bringen – korrekt, legal und mit jemandem, den man anrufen kann, wenn die Unterlagen seltsam werden.',
        'Wir sind keine Visa-Agentur mit angehängtem Sprachkurs. Wir sind Lehrkräfte und Berater, die den Rest des Weges aufgebaut haben, weil unsere Teilnehmenden immer wieder danach gefragt haben.',
      ],
      pillars: [
        {
          title: 'Zertifizierte Lehre',
          body: 'Lehrkräfte nach europäischen Standards, unterrichtet nach den Lehrplänen, auf denen die Prüfungen beruhen.',
        },
        {
          title: 'Dreißig Nationalitäten',
          body: 'Ein Klassenzimmer, in dem Deutsch die einzige gemeinsame Sprache ist – genau darum geht es.',
        },
        {
          title: 'Ein Berater, von Anfang an',
          body: 'Wer Sie anmeldet, ist auch die Person, die in München ans Telefon geht.',
        },
      ],
      cta: 'Kontakt aufnehmen',
    },
    programmes: {
      eyebrow: 'Angebote',
      title: 'Drei Türen.',
      accent: 'Eine Sprache.',
      intro: 'Die meisten kommen für den Kurs und bleiben für die Vermittlung. Wählen Sie Ihren Einstieg.',
      items: [
        {
          level: 'A1 / A2',
          title: 'Grundlagen',
          body: 'Start bei null. Alltagswortschatz, erste ganze Sätze, Grammatik, die endlich Sinn ergibt.',
          duration: '8 Wochen',
          format: 'Präsenz & online',
          href: '/courses',
          featured: false,
          badge: '',
        },
        {
          level: 'B1 / B2',
          title: 'Das Arbeitsniveau',
          body: 'Die Schwelle zur Ausbildung. Prüfungsorientiert, mit Interviewtraining jede Woche.',
          duration: '8 Wochen',
          format: 'Präsenz & online',
          href: '/courses',
          featured: true,
          badge: 'Am häufigsten gewählt',
        },
        {
          level: 'C1',
          title: 'Studium & Berufe',
          body: 'Für Hochschulzulassung, reglementierte Gesundheitsberufe und das Deutsch Ihrer künftigen Kollegen.',
          duration: '8 Wochen',
          format: 'Präsenz & online',
          href: '/courses',
          featured: false,
          badge: '',
        },
      ],
    },
    pathway: {
      eyebrow: 'Der DSS-Weg',
      title: 'Vier Schritte,',
      accent: 'keine Überraschungen.',
      body: 'Wir sagen Ihnen am Anfang, was jede Etappe kostet, wie lange sie dauert und was schiefgehen kann. Dann gehen wir sie mit Ihnen.',
      steps: [
        { title: 'Deutschkurs', body: 'Zertifiziertes B1 erreichen – die gesetzliche Untergrenze für die meisten Ausbildungen.' },
        { title: 'Bewerbung & Matching', body: 'Wir wählen Betriebe und Hochschulen aus, die zu Profil und Noten passen.' },
        { title: 'Visum & Abreise', body: 'Unterlagen, Terminvorbereitung, Botschaftstag, Flug.' },
        { title: 'Ankunft & Integration', body: 'Anmeldung, Konto, Versicherung, Wohnung – mit Beratung vor Ort.' },
      ],
      cta: 'Zum Visumverfahren',
    },
    car: {
      eyebrow: 'Neues Vorhaben',
      title: 'DSS Car',
      accent: 'ist auf der Straße.',
      body: 'Derselbe Anspruch, jetzt für Menschen, die sich in Deutschland so bewegen wollen, wie sie angekommen sind: ruhig und in etwas, das sich lohnt. Ein Premium-Mietwagenservice entsteht.',
      cta: 'Start verfolgen',
      badge: 'Demnächst',
    },
    voices: {
      eyebrow: 'Stimmen',
      title: 'Menschen, die es',
      accent: 'geschafft haben.',
      items: [
        {
          quote:
            'Nach dem B2-Kurs begann ich meine Ausbildung als Pflegefachmann in München. Die DSS hat mir noch ein halbes Jahr später geantwortet.',
          name: 'Mohamed K.',
          origin: 'Marokko',
          role: 'Pflegefachmann, München',
        },
        {
          quote:
            'Sie haben mich vom ersten Deutschkurs bis zur Zulassung an der TU Berlin begleitet. Ich musste nie raten, welches Dokument als Nächstes kommt.',
          name: 'Amara S.',
          origin: 'Senegal',
          role: 'Maschinenbau, TU Berlin',
        },
        {
          quote:
            'Die Visumberatung war der Unterschied. Drei Monate, alles vorbereitet, kein abgelehnter Antrag.',
          name: 'Fatima N.',
          origin: 'Tunesien',
          role: 'Zahnarzthelferin, Hamburg',
        },
      ],
    },
    faq: {
      eyebrow: 'Fragen',
      title: 'Was uns zuerst gefragt wird.',
      items: [
        {
          q: 'Wie viel Deutsch brauche ich, bevor ich anfangen kann?',
          a: 'Keins. Die meisten beginnen bei A1. Für eine Ausbildung brauchen Sie zertifiziertes B1, für die meisten Studiengänge C1 – wir planen von diesem Datum rückwärts.',
        },
        {
          q: 'Garantieren Sie ein Visum?',
          a: 'Das kann niemand ehrlich. Wir garantieren eine vollständige, korrekt vorbereitete Akte und Interviewtraining – die zwei Dinge, die die meisten Fälle entscheiden.',
        },
        {
          q: 'Kann ich lernen, während ich arbeite?',
          a: 'Ja. Wir bieten Abend- und Wochenendgruppen sowie Live-Online-Kurse für Teilnehmende außerhalb Doualas.',
        },
        {
          q: 'Was deckt das Vorfinanzierungsprogramm ab?',
          a: 'Administrative Begleitung, Vermittlung in Ausbildung und Studium, Aktenvorbereitung, Visumhilfe und Ankunftsbegleitung. Sie zahlen einen Eigenanteil und tilgen den Rest schrittweise, sobald Sie in Deutschland verdienen.',
        },
        {
          q: 'Wo sind Sie?',
          a: 'Deido, gegenüber der Bäckerei COAF, im SCB-Gebäude in Douala, Kamerun. Kurse laufen auch online, und wir haben Berater in Deutschland.',
        },
        {
          q: 'Ist die Beratung wirklich kostenlos?',
          a: 'Ja. Das erste Gespräch und die Einschätzung Ihrer Unterlagen kosten nichts. Sie entscheiden erst, wenn Plan und Preis bekannt sind.',
        },
      ],
    },
    cta: {
      eyebrow: 'Nächster Kursstart',
      title: 'Der nächste Kurs beginnt bald.',
      accent: 'Sichern Sie sich den Platz.',
      body: 'Sagen Sie uns, wo Sie stehen und was Sie erreichen wollen. Wir antworten mit Plan, Preis und Termin.',
      primary: 'Kostenlose Beratung buchen',
      secondary: 'Per WhatsApp schreiben',
    },
  },

  about: {
    seo: {
      title: 'Über DSS – eine Sprachschule um Menschen herum',
      description:
        '2014 in Douala gegründet: Die DSS Deutsche SprachSchule unterrichtet Deutsch A1–C2 und begleitet Teilnehmende durch Ausbildung, Studium, Visum und Ankunft.',
    },
    hero: {
      eyebrow: 'Über uns',
      title: 'Wir begannen mit einem Raum',
      accent: 'und einer langen Warteliste.',
      body: 'Zehn Jahre später ist der Raum größer, die Warteliste weg – und das Versprechen unverändert.',
    },
    story: {
      eyebrow: 'Unsere Geschichte',
      title: 'Deutsch von Menschen, die den Weg',
      accent: 'selbst gegangen sind.',
      body: [
        '2014 begann eine kleine Gruppe Lehrkräfte in Deido, Nachbarn Deutsch beizubringen, die in Deutschland studieren wollten, aber keinen Kurs fanden, der sie ernst nahm. Das sprach sich schneller herum, als der Stundenplan hergab.',
        'Was diese ersten Teilnehmenden brauchten, war nie nur Grammatik. Sie brauchten jemanden, der einen Ablehnungsbescheid liest, erklärt, welches Zertifikat die Botschaft will, und offen sagt, dass eine Ausbildung in der Pflege besser zu ihnen passt als ein Jurastudium.',
        'So wuchs die DSS in beide Hälften: eine Sprachschule mit echten Lehrstandards und ein Beratungsbüro, das die Akte führt. Heute kommen Teilnehmende aus über dreißig Ländern, unsere Berater sitzen in Douala und in Deutschland.',
      ],
      signature: 'Das DSS-Team, Douala',
    },
    values: {
      eyebrow: 'Woran wir festhalten',
      title: 'Vier Regeln, die wir nicht beugen.',
      items: [
        {
          title: 'Klare Antworten',
          body: 'Wenn ein Profil nicht durchkommt, sagen wir es, bevor Geld fließt. Ein Nein von uns ist billiger als eine Ablehnung der Botschaft.',
        },
        {
          title: 'Lehre, die trägt',
          body: 'Der Unterricht folgt den Lehrplänen, auf denen die Prüfungen beruhen. Keine Abkürzungen, keine auswendig gelernten Sätze ohne Grammatik.',
        },
        {
          title: 'Eine Akte, ein Ansprechpartner',
          body: 'Ein Berater begleitet Ihren Fall vom ersten Anruf bis zur Ankunft. Sie erzählen Ihre Geschichte nicht immer wieder neu.',
        },
        {
          title: 'Sorge nach der Landung',
          body: 'Der Vertrag endet bei der Abreise, die Beziehung nicht. Die ersten Monate in Deutschland sind meist die härtesten.',
        },
      ],
    },
    numbers: [
      { value: '2014', label: 'Gegründet in Douala' },
      { value: '5.000+', label: 'Begleitete Teilnehmende' },
      { value: '30+', label: 'Unterrichtete Nationalitäten' },
      { value: '2', label: 'Länder, ein Team' },
    ],
    team: {
      eyebrow: 'Das Team',
      title: 'Lehrkräfte, Berater und ein',
      accent: 'sehr geduldiges Büro.',
      body: 'Porträts und vollständige Profile aller Berater werden für diese Seite vorbereitet.',
      roles: [
        { role: 'Schulleitung', note: 'Douala' },
        { role: 'Deutsch-Fakultät', note: 'A1–C2' },
        { role: 'Vermittlung & Visum', note: 'Douala' },
        { role: 'Ankunftsbegleitung', note: 'Deutschland' },
      ],
    },
  },

  courses: {
    seo: {
      title: 'Deutschkurse A1–C2 in Douala und online',
      description:
        'Acht Wochen pro Deutschniveau, A1 bis C1, zertifizierte Lehrkräfte, kleine Gruppen, Goethe- und telc-Prüfungsvorbereitung – in Douala oder live online.',
    },
    hero: {
      eyebrow: 'Deutschkurse',
      title: 'Von Guten Tag',
      accent: 'bis zum unterschriebenen Vertrag.',
      body: 'Sechs Niveaus, je acht Wochen, in kleinen Gruppen von zertifizierten Lehrkräften. In Deido oder live online.',
    },
    levels: {
      eyebrow: 'Niveaus',
      title: 'Was Sie auf jeder Stufe können.',
      items: [
        {
          code: 'A1',
          title: 'Erster Kontakt',
          body: 'Sich vorstellen, bestellen, nach dem Weg fragen, ein einfaches Gespräch über den Tag führen.',
          hours: '120 Stunden',
        },
        {
          code: 'A2',
          title: 'Alltag',
          body: 'Den eigenen Hintergrund beschreiben, Termine regeln, kurze Briefe und Aushänge verstehen.',
          hours: '120 Stunden',
        },
        {
          code: 'B1',
          title: 'Die Schwelle',
          body: 'Das gesetzliche Minimum für die meisten Ausbildungen. Erzählen, beschweren, verhandeln, Nachrichten verstehen.',
          hours: '160 Stunden',
        },
        {
          code: 'B2',
          title: 'Beruflich',
          body: 'Eine Position vertreten, einer Fachdiskussion folgen, eine echte Bewerbung schreiben.',
          hours: '160 Stunden',
        },
        {
          code: 'C1',
          title: 'Studium & reglementierte Berufe',
          body: 'Wissenschaftliche Texte, Medizin- und Rechtswortschatz, Präsentationen ohne Notizen.',
          hours: '160 Stunden',
        },
        {
          code: 'C2',
          title: 'Nahezu muttersprachlich',
          body: 'Nuance, Idiomatik, Register. Für Lehre, Übersetzung und gehobene Berufe.',
          hours: '160 Stunden',
        },
      ],
    },
    formats: {
      eyebrow: 'Formate',
      title: 'So arbeiten wir.',
      items: [
        {
          title: 'Kleine Gruppen',
          body: 'Höchstens zwölf Teilnehmende, damit in jeder Stunde alle sprechen.',
          detail: 'Präsenz, Deido',
        },
        {
          title: 'Live online',
          body: 'Gleiche Lehrkraft, gleicher Lehrplan, für Teilnehmende außerhalb Doualas.',
          detail: 'Zoom, aufgezeichnet',
        },
        {
          title: 'Prüfungsvorbereitung',
          body: 'Sechs Wochen im Goethe- oder telc-Format, mit echten Probeprüfungen.',
          detail: 'B1 · B2 · C1',
        },
        {
          title: 'Einzelunterricht',
          body: 'Für die Visum-Interviewvorbereitung oder den schnellen Weg zu einem Termin.',
          detail: 'Nach Absprache',
        },
      ],
    },
    pricing: {
      eyebrow: 'Gebühren',
      title: 'Klare Preise.',
      accent: 'Keine Überraschungen später.',
      body: 'Kursgebühren werden bei der Anmeldung genannt; die Beratung danach wird separat und schriftlich angeboten, bevor etwas beginnt.',
      plans: [
        {
          name: 'Ein Niveau',
          price: 'Auf Anfrage',
          note: '8 Wochen',
          features: ['120–160 Unterrichtsstunden', 'Alle Materialien inklusive', 'Zertifikat am Ende', 'Gruppe mit max. 12'],
          featured: false,
          badge: '',
        },
        {
          name: 'Weg zu B1',
          price: 'Auf Anfrage',
          note: 'A1 → B1, 6 Monate',
          features: [
            'Drei aufeinanderfolgende Niveaus',
            'Prüfungsvorbereitung inklusive',
            'Eine Beratung pro Niveau',
            'Bevorzugtes Vermittlungsgespräch',
          ],
          featured: true,
          badge: 'Empfohlen',
        },
        {
          name: 'Prüfungs-Sprint',
          price: 'Auf Anfrage',
          note: '6 Wochen',
          features: ['Format-Training', 'Zwei Probeprüfungen', 'Individuelles Feedback', 'Interviewtraining'],
          featured: false,
          badge: '',
        },
      ],
      pricingNote: 'Aktuelle Gebühren in XAF und EUR werden im kostenlosen Gespräch schriftlich bestätigt.',
      cta: 'Gebührenübersicht anfragen',
    },
    cta: {
      eyebrow: 'Einstufung',
      title: 'Unsicher, wohin Sie gehören?',
      accent: 'Wir finden es heraus.',
      body: 'Ein kurzes Gespräch und eine schriftliche Aufgabe reichen, um Sie in die richtige Gruppe zu setzen.',
      primary: 'Einstufung buchen',
      secondary: 'Frage stellen',
    },
  },

  ausbildung: {
    seo: {
      title: 'Ausbildung in Deutschland – Vermittlung und Vorbereitung',
      description:
        'Duale Ausbildung in Deutschland: Voraussetzungen, Branchen, Gehalt und der DSS-Weg vom Deutschkurs zum unterschriebenen Ausbildungsvertrag und Visum.',
    },
    hero: {
      eyebrow: 'Karriere in Deutschland',
      title: 'Verdienen, während Sie lernen.',
      accent: 'Das ist Ausbildung.',
      body: 'Das deutsche duale System zahlt vom ersten Ausbildungsmonat an. Mit zertifiziertem B1 ist eine echte Chance greifbar.',
    },
    intro: {
      eyebrow: 'Das System',
      title: 'Drei Jahre,',
      accent: 'zwei Lernorte.',
      body: [
        'Eine Ausbildung verbindet Betrieb und Berufsschule. Sie arbeiten drei oder vier Tage pro Woche und lernen an den anderen die Theorie des Berufs. Ab dem ersten Tag sind Sie Angestellte mit Vertrag, Gehalt und Krankenversicherung.',
        'Die meisten Ausbildungen dauern drei Jahre, manche zwei. Am Ende steht ein anerkannter deutscher Abschluss – und in Bereichen wie Pflege oder Elektrotechnik oft eine Zusage für eine Festanstellung, bevor Sie fertig sind.',
      ],
      facts: [
        { label: 'Dauer', value: '2–3,5 Jahre' },
        { label: 'Deutschniveau', value: 'B1 minimum' },
        { label: 'Ausbildungsvergütung', value: '900–1.300 € / Monat' },
        { label: 'Abschluss', value: 'Bundesweit anerkannt' },
      ],
    },
    sectors: {
      eyebrow: 'Branchen',
      title: 'Wo Deutschland einstellt.',
      items: [
        {
          title: 'Pflege & Gesundheit',
          body: 'Der größte Mangel im Land, mit dem klarsten Weg zur Niederlassung.',
          demand: 'Sehr hoch',
        },
        {
          title: 'Technik & IT',
          body: 'Mechatronik, Elektrotechnik, Systemadministration, Anwendungsentwicklung.',
          demand: 'Hoch',
        },
        {
          title: 'Hotel & Gastronomie',
          body: 'Köche, Hotelmanagement, Service – stark in den Tourismusregionen.',
          demand: 'Hoch',
        },
        {
          title: 'Handwerk & Bau',
          body: 'Sanitär, Tischlerei, Maurerhandwerk, Heizung und Lüftung.',
          demand: 'Stabil',
        },
      ],
    },
    steps: {
      eyebrow: 'Der Weg',
      title: 'Von Douala',
      accent: 'zum Vertrag.',
      steps: [
        { title: 'B1 erreichen', body: 'Zertifiziertes Deutsch auf B1, für Pflege idealerweise B2. Dieser Schritt lässt sich nicht überspringen.' },
        { title: 'Profil & Unterlagen', body: 'Lebenslauf im deutschen Format, Zeugnisse, Übersetzungen und Anerkennungsprüfungen.' },
        { title: 'Matching & Gespräche', body: 'Wir sprechen Betriebe an, bereiten das Videogespräch vor und verhandeln den Starttermin.' },
        { title: 'Vertrag & Visum', body: 'Unterschriebener Ausbildungsvertrag, dann die Akte für das Ausbildungsvisum und der Botschaftstermin.' },
        { title: 'Ankunft', body: 'Wohnung, Anmeldung, Versicherung und die ersten Wochen im Betrieb – mit Begleitung.' },
      ],
    },
    requirements: {
      eyebrow: 'Was Sie brauchen',
      title: 'Die ehrliche Liste.',
      items: [
        'Einen Schulabschluss, in der Regel vergleichbar mit dem Realschulabschluss',
        'Zertifiziertes Deutsch auf B1 (B2 in Gesundheitsberufen)',
        'Lebenslauf und Motivationsschreiben auf Deutsch',
        'Anerkannte Übersetzungen Ihrer Dokumente',
        'Die Bereitschaft, dort zu leben, wo der Arbeitsplatz ist – nicht nur in Berlin',
      ],
      note: 'Das Alter ist in Deutschland kein Kriterium – wir haben Teilnehmende in den Dreißigern und Vierzigern vermittelt.',
      cta: 'Chancen prüfen lassen',
    },
  },

  studium: {
    seo: {
      title: 'Studium in Deutschland – Zulassung, Anerkennung, Stipendien',
      description:
        'Hochschulzulassung, Zeugnisanerkennung, DAAD-Stipendien und Wohnen: So begleitet DSS Studierende aus Kamerun und Westafrika an deutsche Hochschulen.',
    },
    hero: {
      eyebrow: 'Akademischer Weg',
      title: 'Ein deutscher Abschluss,',
      accent: 'ohne Rätselraten.',
      body: 'Von der Hochschulzugangsberechtigung bis zum ersten Semesterticket – die Unterlagen haben eine Reihenfolge, und wir kennen sie.',
    },
    intro: {
      eyebrow: 'Studieren in Deutschland',
      title: 'Öffentliche Hochschulen,',
      accent: 'wenig Gebühren, hohe Standards.',
      body: [
        'Die meisten öffentlichen Hochschulen erheben keine Studiengebühren, nur einen Semesterbeitrag von etwa 150–350 €, der oft das Nahverkehrsticket enthält. Der Wettbewerb findet nicht beim Preis statt, sondern bei Zulassung und Anerkennung.',
        'Wir prüfen Ihre Zeugnisse gegen das deutsche System, sagen offen, ob ein Studienkolleg-Jahr nötig ist, und bauen die Bewerbungsliste um Ihre Noten – nicht um Wunschdenken.',
      ],
    },
    services: {
      eyebrow: 'Was wir übernehmen',
      title: 'Sechs Aufgaben.',
      items: [
        { title: 'Hochschulzulassung', body: 'Auswahl der Studiengänge und Bewerbung über uni-assist oder direkt.' },
        { title: 'Zeugnisanerkennung', body: 'Gleichwertigkeitsprüfungen und die Erklärungen, die Ihre Zeugnisse brauchen.' },
        { title: 'Stipendien', body: 'DAAD, Länder- und Stiftungsförderung – passend zu Profil und Fristen.' },
        { title: 'Sprachnachweis', body: 'TestDaF, DSH oder Goethe C1, mit Vorbereitung im Kurs.' },
        { title: 'Wohnen', body: 'Anträge beim Studierendenwerk, WGs und was eine Kaution wirklich kostet.' },
        { title: 'Ankunft & Alumni', body: 'Immatrikulation, Aufenthaltstitel und ein Netzwerk, das schon dort ist.' },
      ],
    },
    timeline: {
      eyebrow: 'Zeitplan',
      title: 'Ein realistisches Jahr.',
      items: [
        { when: 'Monat 1–6', what: 'Deutsch bis B2/C1, Unterlagenprüfung, Auswahl der Studiengänge.' },
        { when: 'Monat 6–9', what: 'Bewerbungen, uni-assist, Stipendienakten, Sprachtests.' },
        { when: 'Monat 9–12', what: 'Zulassung, Sperrkonto, Krankenversicherung, Visumtermin.' },
        { when: 'Monat 12+', what: 'Ankunft, Immatrikulation, Aufenthaltstitel, erstes Semester.' },
      ],
      note: 'Fristen sind fest und unnachgiebig. Zu spät anzufangen ist der häufigste Grund, warum ein gutes Profil scheitert.',
      cta: 'Bewerbung planen',
    },
  },

  health: {
    seo: {
      title: 'Gesundheitsberufe in Deutschland – Pflege, Altenpflege, Assistenz',
      description:
        'Deutschland braucht Gesundheitspersonal. DSS bereitet Deutsch für Pflege, Altenpflege, Zahnarztassistenz und PTA vor, mit Anerkennung und Visumhilfe.',
    },
    hero: {
      eyebrow: 'Gesundheit',
      title: 'Deutschland fehlen',
      accent: 'Menschen wie Sie.',
      body: 'Pflege, Altenpflege, Zahnarzt- und Pharmazieassistenz: Berufe mit sicheren Verträgen, fairer Bezahlung und Weg zur Niederlassung.',
    },
    intro: {
      eyebrow: 'Warum Gesundheit',
      title: 'Ein Mangel, der',
      accent: 'nicht verschwindet.',
      body: 'Deutschland fehlen Zehntausende Pflegekräfte, und die Lücke wächst jährlich. Für eine ausgebildete, deutschsprachige Fachkraft aus dem Ausland bedeutet das Wahlfreiheit: Stadt, Arbeitgeber, Spezialisierung.',
      points: [
        'Anerkannter Abschluss und meist unbefristeter Vertrag',
        'Vergütung ab dem ersten Monat, in der Ausbildung oder im Beruf',
        'Klarer Weg zur Niederlassungserlaubnis',
        'Strukturierte Anerkennung mit Sprachbegleitung',
      ],
    },
    jobs: {
      eyebrow: 'Berufe',
      title: 'Vier Wege hinein.',
      items: [
        { title: 'Gesundheits- und Krankenpflege', body: 'Dreijährige anerkannte Ausbildung, die breiteste Karriereleiter im deutschen Gesundheitswesen.', level: 'Deutsch B2' },
        { title: 'Altenpflege', body: 'Stabil, menschlich, überall gesucht – von der Stadtklinik bis zum Landheim.', level: 'B1–B2' },
        { title: 'Zahnarzthelfer/in', body: 'Zweijährige Ausbildung in einer Praxis, enger Patientenkontakt, geregelte Zeiten.', level: 'B1' },
        { title: 'Pharmazeutisch-technische Assistenz', body: 'Apotheken und Pharmaunternehmen, Labor- und Beratungsarbeit.', level: 'B2' },
      ],
    },
    process: {
      eyebrow: 'Anerkennung',
      title: 'Anerkennung, erklärt.',
      body: 'Ausländische Gesundheitsabschlüsse müssen von der Behörde des Bundeslandes anerkannt werden, in dem Sie arbeiten. Es klingt bürokratisch; es ist machbar, wenn die Akte beim ersten Mal vollständig ist.',
      steps: [
        { title: 'Unterlagenprüfung', body: 'Zeugnisse, Notenübersichten, Arbeitszeugnisse, beglaubigte Übersetzungen.' },
        { title: 'Sprachnachweis', body: 'B2 für die meisten Gesundheitsberufe, mit Fachsprachprüfung.' },
        { title: 'Gleichwertigkeit', body: 'Die Behörde vergleicht Ihre Ausbildung mit dem deutschen Standard.' },
        { title: 'Anpassung oder Prüfung', body: 'Bei Lücken: ein Kurs oder eine Kenntnisprüfung, auf die wir vorbereiten.' },
      ],
      cta: 'Mit Gesundheitsberater sprechen',
    },
  },

  visa: {
    seo: {
      title: 'Visum & Ankunft in Deutschland – DSS',
      description:
        'Sprachvisum, Ausbildungsvisum, Studienvisum und Arbeitsvisum: Unterlagenvorbereitung, Interviewtraining und Ankunftshilfe von DSS in Douala.',
    },
    hero: {
      eyebrow: 'Visum & Integration',
      title: 'Die Akte ist das Visum.',
      accent: 'Wir bauen sie richtig.',
      body: 'Die meisten Ablehnungen sind kein Pech. Es sind fehlende Dokumente, falsche Formate und unvorbereitete Gespräche. Alle drei sind lösbar.',
    },
    types: {
      eyebrow: 'Visumarten',
      title: 'Welches für Sie gilt.',
      items: [
        {
          title: 'Sprachvisum',
          body: 'Für Intensivkurse in Deutschland, meist drei bis zwölf Monate.',
          details: ['Kursanmeldung', 'Sperrkonto oder Bürgschaft', 'Krankenversicherung'],
        },
        {
          title: 'Ausbildungsvisum',
          body: 'Für einen unterschriebenen Ausbildungsvertrag – die stärkste Akte der vier.',
          details: ['Ausbildungsvertrag', 'B1-Zertifikat', 'Finanzierungsnachweis'],
        },
        {
          title: 'Studienvisum',
          body: 'Für die Hochschulzulassung, inklusive Studienkolleg, falls nötig.',
          details: ['Zulassungsbescheid', 'Sperrkonto', 'Akademische Unterlagen'],
        },
        {
          title: 'Arbeitsvisum',
          body: 'Für Fachkräfte mit anerkanntem Abschluss und Stellenangebot.',
          details: ['Arbeitsvertrag', 'Anerkennungsbescheid', 'Qualifikationsnachweis'],
        },
      ],
    },
    process: {
      eyebrow: 'Vorbereitung',
      title: 'Was wir tun, bevor',
      accent: 'Sie in der Botschaft stehen.',
      steps: [
        { title: 'Aktenprüfung', body: 'Wir prüfen jedes Dokument gegen die aktuelle Checkliste – nicht gegen die vom letzten Jahr.' },
        { title: 'Übersetzungen', body: 'Beglaubigte Übersetzungen und Kopien im Format, das das Konsulat akzeptiert.' },
        { title: 'Finanznachweis', body: 'Sperrkonto, Bürgschaft oder Vorfinanzierungsschreiben, korrekt formuliert.' },
        { title: 'Interviewtraining', body: 'Zwei Sitzungen auf Deutsch mit den Fragen, die wirklich gestellt werden.' },
        { title: 'Termintag', body: 'Was Sie mitbringen, in welcher Reihenfolge, und wie Sie antworten, wenn man nach dem Warum fragt.' },
      ],
    },
    arrival: {
      eyebrow: 'Nach der Landung',
      title: 'Der erste Monat',
      accent: 'ist die eigentliche Prüfung.',
      items: [
        { title: 'Anmeldung', body: 'Die Adresse registrieren – der Schlüssel, der alles andere öffnet.' },
        { title: 'Bankkonto', body: 'Ein deutsches Konto und wie man ein Sperrkonto freigibt.' },
        { title: 'Krankenversicherung', body: 'Die Anmeldung bei der gesetzlichen Kasse, mit den richtigen Unterlagen.' },
        { title: 'Wohnung', body: 'Übergangszimmer, Mietvertrag, Kaution – und wie ein Betrug aussieht.' },
      ],
      cta: 'Ankunftsbegleitung anfragen',
    },
  },

  stories: {
    seo: {
      title: 'Erfolgsgeschichten – DSS-Teilnehmende in Deutschland',
      description:
        'Pflegekräfte in München, Ingenieure in Berlin, Zahnarzthelferin in Hamburg: Menschen, die bei DSS Deutsch gelernt und sich in Deutschland ein Leben aufgebaut haben.',
    },
    hero: {
      eyebrow: 'Erfolgsgeschichten',
      title: 'Der Beweis',
      accent: 'arbeitet gerade.',
      body: 'Einige der Tausenden, die in einem Klassenzimmer in Deido begonnen haben.',
    },
    items: [
      {
        quote:
          'Ich kam mit Schulfranzösisch und ohne Deutsch. Vierzehn Monate später war ich in München, in Uniform, in meiner ersten Schicht. Der Kurs war hart, und das Team hat nie etwas anderes behauptet.',
        name: 'Mohamed K.',
        origin: 'Marokko',
        role: 'Pflegefachmann, München',
        year: '2021',
      },
      {
        quote:
          'Meine Zeugnisse wurden zweimal abgelehnt, bevor die DSS sie prüfte. Der dritte Antrag klappte. Jetzt bin ich im vierten Semester an der TU Berlin.',
        name: 'Amara S.',
        origin: 'Senegal',
        role: 'Maschinenbau, TU Berlin',
        year: '2022',
      },
      {
        quote:
          'Das Interviewtraining war der Teil, mit dem ich nicht gerechnet hatte. Sie stellten dieselben Fragen wie das Konsulat. Ich antwortete ruhig.',
        name: 'Fatima N.',
        origin: 'Tunesien',
        role: 'Zahnarzthelferin, Hamburg',
        year: '2023',
      },
      {
        quote:
          'Ich war 34 und dachte, es sei zu spät. Die DSS sagte, in Deutschland sei das Alter kein Kriterium. Sie hatten recht.',
        name: 'Jean-Pierre M.',
        origin: 'Kamerun',
        role: 'Elektriker, Leipzig',
        year: '2023',
      },
      {
        quote:
          'Meine Beraterin antwortete um 23 Uhr, als mein Flug gestrichen wurde. Das steht in keinem Vertrag. Es ist einfach, wer sie sind.',
        name: 'Aissatou B.',
        origin: 'Guinea',
        role: 'Hotelmanagement, Köln',
        year: '2024',
      },
      {
        quote:
          'Nur wegen der Vorfinanzierung konnte ich anfangen. Ich habe sie in acht Monaten zurückgezahlt, sobald ich arbeitete.',
        name: 'Ibrahim T.',
        origin: 'Tschad',
        role: 'Pflegekraft, Hannover',
        year: '2024',
      },
    ],
    cta: {
      title: 'Ihre Geschichte',
      accent: 'ist die nächste.',
      body: 'Sie beginnt mit einem Gespräch, nicht mit einer Zahlung.',
      primary: 'Kostenlose Beratung buchen',
      secondary: 'Journal lesen',
    },
  },

  blog: {
    seo: {
      title: 'Journal – Deutsch, Visum und Leben in Deutschland',
      description:
        'Praxisnahe Beiträge der DSS zu Deutschniveaus, Visumänderungen, Ausbildungsgehältern und dem echten Ankommen in Deutschland.',
    },
    hero: {
      eyebrow: 'Journal',
      title: 'Notizen von',
      accent: 'beiden Seiten der Reise.',
      body: 'Verständliche Leitfäden, geschrieben von den Menschen, die ans Telefon gehen.',
    },
    readTime: 'Min. Lesezeit',
    posts: [
      {
        slug: 'b1-certificate',
        tag: 'Deutschkurse',
        date: '2026-09-18',
        title: 'B1 ist kein Stück Papier. Es ist eine Tür.',
        excerpt:
          'Warum das B1-Zertifikat mehr über Ihre deutsche Zukunft entscheidet als jedes andere Dokument – und was zum Bestehen wirklich nötig ist.',
        body: [
          'Auf B1 hört Deutsch auf, ein Schulfach zu sein, und wird ein Werkzeug. Sie können einem Gespräch zwischen zwei anderen folgen, dem Vermieter schreiben und den Brief der Ausländerbehörde verstehen. Es ist außerdem das gesetzliche Minimum für die meisten Ausbildungen und für das Sprachvisum.',
          'Was Prüfer wirklich testen, ist nicht die Größe des Wortschatzes. Es ist, ob Sie neunzig Sekunden lang eine Position halten können, ohne in Einzelwörter zu zerfallen, ob Sie eine kurze Durchsage verstehen, die einmal gesprochen wird, und ob Ihr Text Anfang, Mitte und eine Bitte am Ende hat.',
          'Unsere B1-Gruppen verbringen ein Drittel der Zeit genau damit: sprechen unter leichten Druck, mit Rückmeldung in derselben Stunde. Grammatik zählt, aber Grammatik allein hat noch niemanden von A2 auf B1 gebracht. Die Sprache schlecht und laut zu benutzen, schon.',
        ],
      },
      {
        slug: 'visa-2026',
        tag: 'Visum',
        date: '2026-08-04',
        title: 'Was sich im Visumverfahren geändert hat – und was nicht',
        excerpt:
          'Das Fachkräfteeinwanderungsgesetz hat manche Wege schneller gemacht. Die Grundlagen sind genau da geblieben, wo sie waren.',
        body: [
          'Deutschland hat den Zugang für qualifizierte Fachkräfte erleichtert, und die Änderungen sind real: Die Anerkennung ausländischer Abschlüsse ist in mehreren Bundesländern schneller geworden, die Schwelle für die Blaue Karte EU hat sich verschoben. Unverändert ist der Grund, aus dem die meisten Akten scheitern.',
          'Akten scheitern weiter an den gewöhnlichen Dingen. Eine fehlende beglaubigte Übersetzung. Ein zu spät eröffnetes Sperrkonto. Ein Motivationsschreiben aus einer Vorlage, das nichts über den Bewerber sagt. Ein Zertifikat, dessen Gültigkeit abgelaufen ist, während die Akte wartete.',
          'Lesen Sie die aktuelle Checkliste der Auslandsvertretung, bei der Sie den Antrag stellen – nicht die Version aus einem Forum von 2022. Und lesen Sie sie ein zweites Mal, mit jemandem, der kein Interesse daran hat, Ihnen zu sagen, was Sie hören wollen.',
        ],
      },
      {
        slug: 'first-month',
        tag: 'Ankunft',
        date: '2026-06-22',
        title: 'Ihr erster Monat in Deutschland, in der richtigen Reihenfolge',
        excerpt:
          'Anmeldung, Konto, Versicherung, Wohnung. Wer diese vier Dinge falsch ordnet, verliert Wochen.',
        body: [
          'Die Anmeldung der Adresse kommt zuerst, und fast alles andere wartet darauf. Sie brauchen einen Termin im Bürgeramt, eine Wohnungsgeberbestätigung und Geduld. Buchen Sie den Termin in der Woche der Ankunft, nicht in der Woche, in der Sie sich angekommen fühlen.',
          'Mit der Meldebescheinigung eröffnen Sie ein deutsches Konto und geben das Sperrkonto frei. Mit Konto und Arbeits- oder Ausbildungsvertrag wird die Anmeldung bei der Krankenkasse verwaltungstechnisch einfach statt rätselhaft.',
          'Wohnen ist das lange Spiel. Übergangszimmer, eine Kaution von bis zu drei Kaltmieten und ein Markt, der oft Papiere verlangt, die Sie noch nicht haben. Suchen Sie vor dem Abflug, rechnen Sie mit einem Umzug und zahlen Sie nie eine Kaution für eine Wohnung, die Sie nicht gesehen oder geprüft haben.',
        ],
      },
    ],
  },

  contact: {
    seo: {
      title: 'Kontakt – kostenlose Beratung in Douala oder online',
      description:
        'Sprechen Sie mit DSS über Deutschkurse, Ausbildung, Studium oder Visum. Deido, Douala (SCB-Gebäude), WhatsApp +237 689 337 992, Antwort von Montag bis Freitag.',
    },
    hero: {
      eyebrow: 'Kontakt',
      title: 'Sagen Sie uns, wo',
      accent: 'Sie ankommen wollen.',
      body: 'Ein kostenloses, ruhiges Gespräch. Keine Verpflichtung, kein Druck – und eine ehrliche Einschätzung Ihrer Chancen.',
    },
    form: {
      title: 'Schreiben Sie uns',
      firstName: 'Vorname',
      lastName: 'Nachname',
      email: 'E-Mail',
      phone: 'Telefon / WhatsApp',
      interest: 'Ich interessiere mich für',
      interests: [
        'Deutschkurse',
        'Ausbildung in Deutschland',
        'Studium in Deutschland',
        'Gesundheitsberufe',
        'Visum & Integration',
        'DSS Car',
      ],
      message: 'Nachricht',
      messagePlaceholder: 'Wo stehen Sie gerade, und was möchten Sie erreichen?',
      consent: 'Ich stimme zu, dass DSS mich zu meiner Anfrage kontaktiert.',
      submit: 'Nachricht senden',
    },
    details: {
      title: 'So finden Sie uns',
      emailLabel: 'E-Mail',
      emailValue: 'Kontakt.deutschesprache@gmail.com',
      phoneLabel: 'Telefon / WhatsApp',
      phoneValues: ['+237 689 337 992', '+49 177 448 0274'],
      hoursLabel: 'Öffnungszeiten',
      hoursValue: 'Montag – Freitag, 8:00 – 21:00',
      addressLabel: 'Adresse',
      addressValue: 'Deido, gegenüber der Bäckerei COAF, SCB-Gebäude – Douala, Kamerun',
      whatsappCta: 'Per WhatsApp schreiben',
      responseNote: 'Wir antworten innerhalb eines Werktages.',
    },
  },

  cars: {
    seo: {
      title: 'DSS Car – Premium-Mietwagen in Deutschland, demnächst',
      description:
        'DSS Car bereitet einen Premium-Mietwagenservice in Deutschland vor: ausgewählte Fahrzeuge, transparente Bedingungen, derselbe Anspruch wie seit 2014.',
    },
    hero: {
      eyebrow: 'DSS Car · Neues Vorhaben',
      title: 'Kommen Sie an,',
      accent: 'wie Sie es sich vorgestellt haben.',
      body: 'Ein Premium-Mietwagenservice für Deutschland – von dem Team, das seit zehn Jahren Menschen dorthin bringt.',
      badge: 'Demnächst',
      cta: 'Interesse vormerken',
      secondary: 'Die Idee ansehen',
      image: '/images/car-hero.jpg',
      alt: 'Eine dunkle Premium-Limousine auf einer ruhigen deutschen Straße in der Abenddämmerung',
    },
    manifesto: {
      eyebrow: 'Warum Autos',
      title: 'Sie haben Jahre',
      accent: 'gebraucht, um anzukommen.',
      body: [
        'Die ersten Wochen in einem neuen Land bestehen aus kleinen Wegen: um acht die Meldebehörde, um zwei der Besuch im Betrieb, dazwischen eine Wohnungsbesichtigung am anderen Ende der Stadt. Der Nahverkehr ist ausgezeichnet – und manchmal trotzdem nicht genug.',
        'DSS Car wird gepflegte, wirklich hochwertige Fahrzeuge vermieten. Nicht die billigste Flotte, nicht eine gesichtslose App. Persönlich übergeben, richtig erklärt, ohne Überraschungsrechnung zurückgegeben.',
        'Dasselbe Prinzip wie in der Schule: ein Standard, klar benannt, eingehalten.',
      ],
    },
    pillars: {
      eyebrow: 'Der Standard',
      title: 'Vier Zusagen.',
      items: [
        { title: 'Kuratierte Flotte', body: 'Wenige Fahrzeuge, jedes vor jeder Übergabe vorbereitet und geprüft.' },
        { title: 'Ehrliche Bedingungen', body: 'Kaution, Selbstbeteiligung und Tankregel erklärt, bevor Sie unterschreiben – in Ihrer Sprache.' },
        { title: 'In ganz Deutschland', body: 'Übergabepunkte in den Städten, in denen unsere Teilnehmenden tatsächlich landen.' },
        { title: 'Ein Mensch, kein Bot', body: 'Jemand, der ans Telefon geht und Ihr gebuchtes Auto kennt.' },
      ],
    },
    fleet: {
      eyebrow: 'Flotte',
      title: 'Was wir vorbereiten.',
      note: 'Kategorien zur Planung – die endgültigen Fahrzeuge werden ausgewählt.',
      items: [
        { name: 'Executive Limousine', body: 'Für Ankunft, Termine und den ersten professionellen Eindruck.', seats: '4 Sitze', transmission: 'Automatik' },
        { name: 'Kombi', body: 'Platz für zwei Koffer und ein neues Leben.', seats: '5 Sitze', transmission: 'Automatik' },
        { name: 'Kompakt-Premium', body: 'Stadthandling, Tiefgaragen, Wochenendausflüge.', seats: '5 Sitze', transmission: 'Automatik' },
        { name: 'Elektro', body: 'Leise, schnell und auf deutschen Straßen günstiger im Betrieb.', seats: '5 Sitze', transmission: 'Automatik' },
      ],
    },
    timeline: {
      eyebrow: 'Fahrplan',
      title: 'Wo wir stehen.',
      items: [
        { when: 'Jetzt', what: 'Fahrzeugauswahl, Versicherungspartner, Bedingungen.' },
        { when: 'Als Nächstes', what: 'Pilotflotte in einer deutschen Stadt, nur auf Einladung.' },
        { when: 'Danach', what: 'Offene Buchung, zweite Stadt, Langzeitmiete für Teilnehmende.' },
      ],
    },
    interest: {
      title: 'Seien Sie zuerst am Steuer.',
      body: 'Hinterlassen Sie Ihre E-Mail – wir schreiben einmal, wenn die Buchung öffnet. Sonst nichts.',
      placeholder: 'sie@beispiel.de',
      cta: 'Vormerken',
      success: 'Sie stehen auf der Liste. Wir schreiben einmal, und nur einmal.',
      privacy: 'Eine E-Mail zum Start. Kein Newsletter, keine Weitergabe.',
    },
  },

  legal: {
    imprint: {
      title: 'Impressum',
      seoTitle: 'Impressum – DSS Deutsche SprachSchule',
      seoDescription: 'Anbieterkennzeichnung und rechtliche Hinweise für dss-institut.com.',
      body: [
        'DSS Deutsche SprachSchule\nDeido, gegenüber der Bäckerei COAF, SCB-Gebäude\nDouala, Kamerun',
        'Kontakt: Kontakt.deutschesprache@gmail.com · +237 689 337 992',
        'Verantwortlich für den Inhalt: DSS Deutsche SprachSchule, Douala. Diese Website ist ein Redesign-Konzept; Firmendaten, Registernummer und Umsatzsteuerangaben sind vor Veröffentlichung durch DSS zu bestätigen.',
      ],
    },
    privacy: {
      title: 'Datenschutz',
      seoTitle: 'Datenschutz – DSS Deutsche SprachSchule',
      seoDescription: 'Wie DSS personenbezogene Daten auf dieser Website verarbeitet.',
      body: [
        'Diese Website erhebt nur, was Sie uns senden. Das Kontaktformular übermittelt die ausgefüllten Felder an unser Team, damit wir Ihre Anfrage beantworten können.',
        'Es werden keine Werbe-Cookies gesetzt und keine Analysedienste Dritter geladen. Ihre Sprachwahl liegt in einem First-Party-Cookie, damit die Seite in der gewählten Sprache öffnet.',
        'Der Assistent beantwortet Fragen ausschließlich aus den Inhalten dieser Website. Ihre Nachrichten werden nach der Antwort nicht gespeichert.',
        'Für die Löschung Ihrer Daten schreiben Sie an Kontakt.deutschesprache@gmail.com.',
      ],
    },
    terms: {
      title: 'AGB',
      seoTitle: 'AGB – DSS Deutsche SprachSchule',
      seoDescription: 'Allgemeine Geschäftsbedingungen für DSS-Kurse und Beratung.',
      body: [
        'Die Kursanmeldung wird verbindlich, sobald die Gebühr schriftlich bestätigt und die erste Rate bezahlt ist. Plätze werden in der Reihenfolge der Zahlung vergeben.',
        'Gebühren für Kurse, Vermittlung und Visumberatung werden getrennt angeboten und vor Beginn schriftlich bestätigt. Keine Beratungsleistung ist stillschweigend in einer Kursgebühr enthalten.',
        'Eine Stornierung vor der ersten Stunde wird abzüglich einer Bearbeitungsgebühr erstattet. Danach sind Gebühren nicht erstattungsfähig, der Platz kann jedoch einmal auf einen anderen Kursstart übertragen werden.',
        'DSS leistet Vorbereitung und Begleitung. Entscheidungen über Visa, Zulassungen und Anstellungen liegen bei Behörden und Arbeitgebern und können nicht garantiert werden.',
      ],
    },
  },

  notFound: {
    title: 'Diese Seite ist ohne uns nach Deutschland gefahren.',
    body: 'Die Adresse gibt es nicht mehr – oder nie. Der Weg zurück ist kurz.',
    cta: 'Zur Startseite',
    secondary: 'Zu den Angeboten',
  },

  error: {
    title: 'Etwas hat uns unterbrochen.',
    body: 'Ein unerwarteter Fehler hat diese Seite am Laden gehindert. Sie trifft keine Schuld.',
    cta: 'Erneut versuchen',
    secondary: 'Zur Startseite',
  },
}
