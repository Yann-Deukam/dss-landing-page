import type { Dictionary } from './en'

export const fr: Dictionary = {
  meta: {
    siteName: 'DSS Deutsche SprachSchule',
    shortName: 'DSS',
    tagline: 'Allemand, Ausbildung et études – de Douala vers l’Allemagne.',
    localeName: 'Français',
    localeShort: 'FR',
  },

  nav: {
    home: 'Accueil',
    about: 'À propos',
    offers: 'Programmes',
    courses: 'Cours d’allemand',
    ausbildung: 'Ausbildung',
    studium: 'Études',
    health: 'Santé',
    visa: 'Visa & arrivée',
    stories: 'Témoignages',
    blog: 'Journal',
    contact: 'Contact',
    cars: 'DSS Car',
    cta: 'Réserver une consultation',
    menu: 'Menu',
    close: 'Fermer',
    language: 'Langue',
  },

  common: {
    learnMore: 'En savoir plus',
    readMore: 'Lire la suite',
    allProgrammes: 'Tous les programmes',
    viewAll: 'Tout voir',
    backHome: 'Retour à l’accueil',
    comingSoon: 'Bientôt',
    soon: 'Bientôt',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    phone: 'Téléphone',
    hours: 'Horaires',
    address: 'Adresse',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    sent: 'Merci – nous vous répondons très vite.',
    formError: 'L’envoi n’a pas abouti. Réessayez ou écrivez-nous directement.',
    required: 'Obligatoire',
    optional: 'facultatif',
    apply: 'Postuler',
    start: 'Commencer',
    since: 'Depuis 2014',
    scroll: 'Défiler',
    next: 'Suivant',
    previous: 'Précédent',
    slide: 'Visuel',
    of: 'sur',
    loading: 'Chargement',
    retry: 'Réessayer',
    somethingWentWrong: 'Une erreur est survenue',
    chatTitle: 'Assistant DSS',
    chatIntro:
      'Posez vos questions sur les cours, le visa, les frais ou l’arrivée en Allemagne. Je réponds uniquement à partir du contenu publié sur ce site.',
    chatPlaceholder: 'Votre question…',
    chatSend: 'Envoyer',
    chatThinking: 'Je vérifie…',
    chatSources: 'Source',
    chatFallback:
      'Ce point n’est pas encore publié sur le site. Écrivez à Kontakt.deutschesprache@gmail.com ou sur WhatsApp – une personne vous répondra.',
    chatDisclaimer: 'Les réponses proviennent du contenu DSS. Pour un conseil engageant, parlez à un conseiller.',
    chatSuggestions: [
      'Quel niveau d’allemand faut-il pour une Ausbildung ?',
      'Que couvre le programme de préfinancement ?',
      'Combien de temps prend la procédure de visa ?',
    ],
  },

  home: {
    seo: {
      title: 'DSS – Apprendre l’allemand. Arriver en Allemagne.',
      description:
        'Cours d’allemand A1–C2, placement en Ausbildung et à l’université, accompagnement visa et installation depuis Douala, Cameroun. 5 000+ participants, 10+ ans.',
    },
    hero: {
      slides: [
        {
          kicker: 'École de langue allemande · Douala & en ligne',
          title: 'Votre chemin vers l’Allemagne',
          accent: 'commence par une phrase.',
          body: 'Nous enseignons la langue, puis nous vous accompagnons à travers l’Ausbildung, l’université et le consulat – jusqu’à ce que vous teniez debout, seul, en Allemagne.',
          cta: 'Démarrer ma candidature',
          href: '/contact',
          image: '/images/hero-classroom.jpg',
          alt: 'Un cours d’allemand DSS à Douala, l’enseignant écrit au tableau',
        },
        {
          kicker: 'A1 à C2 · référentiel Goethe',
          title: 'La langue d’abord.',
          accent: 'Le métier ensuite.',
          body: 'Huit semaines par niveau, petits groupes et une préparation qui correspond exactement à ce que Goethe et telc demandent.',
          cta: 'Voir les niveaux',
          href: '/courses',
          image: '/images/hero-learning.jpg',
          alt: 'Des participants travaillent ensemble dans un manuel d’allemand',
        },
        {
          kicker: 'Une équipe, deux pays',
          title: 'Nous restons jusqu’à ce que',
          accent: 'vous soyez chez vous.',
          body: 'Mairie, compte bancaire, assurance, logement. Nos conseillers à Douala et en Allemagne couvrent les premiers mois.',
          cta: 'Nous rencontrer',
          href: '/about',
          image: '/images/hero-arrival.jpg',
          alt: 'Une participante arrive en gare allemande avec sa valise',
        },
      ],
      statsLabel: 'DSS en chiffres',
      scrollCue: 'Défiler pour découvrir',
    },
    stats: [
      { value: '5 000+', label: 'Participants accompagnés', note: 'depuis 2014' },
      { value: '10+', label: 'Années d’expérience', note: 'Douala & Allemagne' },
      { value: '30+', label: 'Nationalités', note: 'une seule salle' },
      { value: 'A1–C2', label: 'Tous les niveaux', note: 'référentiel Goethe' },
    ],
    intro: {
      eyebrow: 'Qui nous sommes',
      title: 'Une école de langue qui se comporte',
      accent: 'comme une famille à l’étranger.',
      body: [
        'Depuis plus de dix ans, la DSS Deutsche SprachSchule fait une seule chose : faire entrer des habitants du Cameroun et de toute l’Afrique de l’Ouest dans des salles de classe, des ateliers d’apprentissage et des amphis allemands – correctement, légalement, et avec quelqu’un à appeler quand les documents deviennent étranges.',
        'Nous ne sommes pas une agence de visa avec un cours de langue greffé. Nous sommes des enseignants et des conseillers qui ont construit le reste du parcours parce que nos participants n’arrêtaient pas de le demander.',
      ],
      pillars: [
        {
          title: 'Un enseignement certifié',
          body: 'Des enseignants formés aux standards européens, sur les programmes dont les examens sont issus.',
        },
        {
          title: 'Trente nationalités',
          body: 'Une salle où l’allemand est la seule langue commune – c’est précisément l’objectif.',
        },
        {
          title: 'Un conseiller, du début à la fin',
          body: 'La personne qui vous inscrit est celle qui répond à Munich.',
        },
      ],
      cta: 'Prendre contact',
    },
    programmes: {
      eyebrow: 'Programmes',
      title: 'Trois portes.',
      accent: 'Une langue.',
      intro: 'La plupart viennent pour le cours et restent pour le placement. Choisissez votre point de départ.',
      items: [
        {
          level: 'A1 / A2',
          title: 'Fondations',
          body: 'Partir de zéro. Vocabulaire du quotidien, premières phrases complètes, grammaire qui devient logique.',
          duration: '8 semaines',
          format: 'Présentiel & en ligne',
          href: '/courses',
          featured: false,
          badge: '',
        },
        {
          level: 'B1 / B2',
          title: 'Le niveau qui travaille',
          body: 'Le seuil de l’Ausbildung. Orienté examen, avec entraînement à l’entretien chaque semaine.',
          duration: '8 semaines',
          format: 'Présentiel & en ligne',
          href: '/courses',
          featured: true,
          badge: 'Le plus choisi',
        },
        {
          level: 'C1',
          title: 'Université & professions',
          body: 'Pour l’admission, les professions de santé réglementées et l’allemand de vos futurs collègues.',
          duration: '8 semaines',
          format: 'Présentiel & en ligne',
          href: '/courses',
          featured: false,
          badge: '',
        },
      ],
    },
    pathway: {
      eyebrow: 'Le parcours DSS',
      title: 'Quatre étapes,',
      accent: 'aucune surprise.',
      body: 'Nous vous disons dès le départ ce que coûte chaque étape, combien de temps elle prend et ce qui peut échouer. Ensuite nous la faisons avec vous.',
      steps: [
        { title: 'Cours d’allemand', body: 'Atteindre un B1 certifié – le plancher légal de la plupart des formations.' },
        { title: 'Candidature & matching', body: 'Nous présélectionnons les entreprises et universités qui correspondent à votre profil et à vos notes.' },
        { title: 'Visa & départ', body: 'Dossiers, préparation du rendez-vous, jour de l’ambassade, vol.' },
        { title: 'Arrivée & intégration', body: 'Anmeldung, banque, assurance, logement – avec un conseiller sur place.' },
      ],
      cta: 'Voir la procédure visa',
    },
    car: {
      eyebrow: 'Nouveau projet',
      title: 'DSS Car',
      accent: 'est sur la route.',
      body: 'Le même niveau d’attention, désormais pour ceux qui veulent traverser l’Allemagne comme ils y sont arrivés : calmement, et dans quelque chose qui en vaut la peine. Un service premium de location de voitures est en préparation.',
      cta: 'Suivre le lancement',
      badge: 'Bientôt',
    },
    voices: {
      eyebrow: 'Témoignages',
      title: 'Des gens qui',
      accent: 'y sont arrivés.',
      items: [
        {
          quote:
            'Après le cours B2, j’ai commencé ma formation d’infirmier à Munich. La DSS me répondait encore six mois plus tard.',
          name: 'Mohamed K.',
          origin: 'Maroc',
          role: 'Infirmier, Munich',
        },
        {
          quote:
            'Ils m’ont accompagnée du premier cours jusqu’à l’admission à la TU Berlin. Je n’ai jamais eu à deviner le document suivant.',
          name: 'Amara S.',
          origin: 'Sénégal',
          role: 'Génie mécanique, TU Berlin',
        },
        {
          quote:
            'Le conseil visa a tout changé. Trois mois, dossier complet, aucun refus.',
          name: 'Fatima N.',
          origin: 'Tunisie',
          role: 'Assistante dentaire, Hambourg',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Ce qu’on nous demande d’abord.',
      items: [
        {
          q: 'Combien d’allemand faut-il avant de commencer ?',
          a: 'Aucun. La plupart commencent en A1. Pour une Ausbildung il faut un B1 certifié, et pour la plupart des études universitaires un C1 – nous planifions à rebours depuis cette date.',
        },
        {
          q: 'Garantissez-vous un visa ?',
          a: 'Personne ne peut honnêtement le faire. Nous garantissons un dossier complet, correctement préparé, et un entraînement à l’entretien – les deux éléments qui décident la majorité des cas.',
        },
        {
          q: 'Puis-je étudier en travaillant ?',
          a: 'Oui. Nous proposons des groupes en soirée et le week-end, ainsi que des cours en ligne en direct pour ceux qui ne sont pas à Douala.',
        },
        {
          q: 'Que couvre le programme de préfinancement ?',
          a: 'L’accompagnement administratif, le placement en Ausbildung et à l’université, la préparation du dossier, l’aide au visa et l’accueil à l’arrivée. Vous versez une participation initiale, puis remboursez progressivement une fois que vous gagnez votre vie en Allemagne.',
        },
        {
          q: 'Où êtes-vous situés ?',
          a: 'À Deido, en face de la boulangerie COAF, immeuble SCB à Douala, Cameroun. Les cours se donnent aussi en ligne et nous avons des conseillers en Allemagne.',
        },
        {
          q: 'La consultation est-elle vraiment gratuite ?',
          a: 'Oui. Le premier échange et l’évaluation de votre dossier ne coûtent rien. Vous vous engagez seulement quand le plan et le prix sont clairs.',
        },
      ],
    },
    cta: {
      eyebrow: 'Prochaine session',
      title: 'La prochaine session approche.',
      accent: 'Réservez votre place.',
      body: 'Dites-nous où vous en êtes et où vous voulez arriver. Nous revenons avec un plan, un prix et une date.',
      primary: 'Consultation gratuite',
      secondary: 'Écrire sur WhatsApp',
    },
  },

  about: {
    seo: {
      title: 'À propos de DSS – une école de langue centrée sur les personnes',
      description:
        'Fondée à Douala en 2014, la DSS Deutsche SprachSchule enseigne l’allemand A1–C2 et accompagne les participants vers l’Ausbildung, l’université, le visa et l’arrivée.',
    },
    hero: {
      eyebrow: 'À propos',
      title: 'Nous avons commencé avec une salle',
      accent: 'et une longue liste d’attente.',
      body: 'Dix ans plus tard, la salle est plus grande, la liste a disparu, et la promesse n’a pas changé.',
    },
    story: {
      eyebrow: 'Notre histoire',
      title: 'L’allemand par des gens qui ont',
      accent: 'fait le trajet eux-mêmes.',
      body: [
        'En 2014, un petit groupe d’enseignants à Deido a commencé à donner des cours d’allemand à des voisins qui voulaient étudier en Allemagne mais ne trouvaient aucun cours qui les prenait au sérieux. La nouvelle a circulé plus vite que l’emploi du temps ne le permettait.',
        'Ce dont ces premiers participants avaient besoin n’était jamais seulement la grammaire. Il leur fallait quelqu’un pour lire une lettre de refus, expliquer quel certificat l’ambassade voulait, dire franchement qu’une Ausbildung en soins infirmiers leur conviendrait mieux qu’un cursus de droit.',
        'La DSS a donc grandi en deux moitiés : une école de langue avec de vraies exigences pédagogiques, et un bureau de conseil qui gère le dossier. Aujourd’hui les participants viennent de plus de trente pays, et nos conseillers sont à Douala et en Allemagne.',
      ],
      signature: 'L’équipe DSS, Douala',
    },
    values: {
      eyebrow: 'Nos principes',
      title: 'Quatre règles que nous ne plions pas.',
      items: [
        {
          title: 'Des réponses franches',
          body: 'Si un profil ne passera pas, nous le disons avant que l’argent ne circule. Un non de notre part coûte moins cher qu’un refus d’ambassade.',
        },
        {
          title: 'Un enseignement solide',
          body: 'Les cours suivent les programmes sur lesquels reposent les examens. Pas de raccourcis, pas de phrases apprises sans grammaire.',
        },
        {
          title: 'Un dossier, un référent',
          body: 'Un conseiller suit votre cas du premier appel à l’arrivée. Vous ne racontez jamais votre histoire à un nouvel inconnu.',
        },
        {
          title: 'Le suivi après l’atterrissage',
          body: 'Le contrat s’arrête au départ, la relation non. Les premiers mois en Allemagne sont souvent les plus durs.',
        },
      ],
    },
    numbers: [
      { value: '2014', label: 'Fondée à Douala' },
      { value: '5 000+', label: 'Participants guidés' },
      { value: '30+', label: 'Nationalités enseignées' },
      { value: '2', label: 'Pays, une équipe' },
    ],
    team: {
      eyebrow: 'L’équipe',
      title: 'Des enseignants, des conseillers et un',
      accent: 'bureau très patient.',
      body: 'Les portraits et profils complets de chaque conseiller sont en préparation pour cette page.',
      roles: [
        { role: 'Direction', note: 'Douala' },
        { role: 'Faculté d’allemand', note: 'A1–C2' },
        { role: 'Placement & visa', note: 'Douala' },
        { role: 'Accueil à l’arrivée', note: 'Allemagne' },
      ],
    },
  },

  courses: {
    seo: {
      title: 'Cours d’allemand A1–C2 à Douala et en ligne',
      description:
        'Huit semaines par niveau, de A1 à C1, enseignants certifiés, petits groupes, préparation Goethe et telc – à Douala ou en ligne en direct.',
    },
    hero: {
      eyebrow: 'Cours d’allemand',
      title: 'De Guten Tag',
      accent: 'au contrat signé.',
      body: 'Six niveaux, huit semaines chacun, en petits groupes avec des enseignants certifiés. À Deido ou en ligne.',
    },
    levels: {
      eyebrow: 'Niveaux',
      title: 'Ce que vous savez faire à chaque étape.',
      items: [
        {
          code: 'A1',
          title: 'Premier contact',
          body: 'Se présenter, commander, demander son chemin, tenir une conversation simple sur sa journée.',
          hours: '120 heures',
        },
        {
          code: 'A2',
          title: 'Vie quotidienne',
          body: 'Décrire son parcours, gérer des rendez-vous, comprendre de courtes lettres et des affiches.',
          hours: '120 heures',
        },
        {
          code: 'B1',
          title: 'Le seuil',
          body: 'Le minimum légal pour la plupart des formations. Raconter, réclamer, négocier, comprendre les infos.',
          hours: '160 heures',
        },
        {
          code: 'B2',
          title: 'Professionnel',
          body: 'Défendre une position, suivre une discussion technique, écrire une vraie candidature.',
          hours: '160 heures',
        },
        {
          code: 'C1',
          title: 'Université & professions réglementées',
          body: 'Lecture académique, vocabulaire médical et juridique, exposés sans notes.',
          hours: '160 heures',
        },
        {
          code: 'C2',
          title: 'Quasi natif',
          body: 'Nuance, idiomes, registre. Pour l’enseignement, la traduction et les postes seniors.',
          hours: '160 heures',
        },
      ],
    },
    formats: {
      eyebrow: 'Formats',
      title: 'Comment nous enseignons.',
      items: [
        {
          title: 'Petits groupes',
          body: 'Douze participants maximum, pour que chacun parle à chaque séance.',
          detail: 'Présentiel, Deido',
        },
        {
          title: 'En ligne en direct',
          body: 'Même enseignant, même programme, pour ceux qui sont hors de Douala.',
          detail: 'Zoom, enregistré',
        },
        {
          title: 'Préparation examen',
          body: 'Six semaines sur le format Goethe ou telc, avec examens blancs chronométrés.',
          detail: 'B1 · B2 · C1',
        },
        {
          title: 'Cours individuel',
          body: 'Pour l’entretien de visa ou un objectif avec une date serrée.',
          detail: 'Sur demande',
        },
      ],
    },
    pricing: {
      eyebrow: 'Tarifs',
      title: 'Des prix clairs.',
      accent: 'Aucune surprise ensuite.',
      body: 'Les frais de cours sont annoncés à l’inscription ; le conseil qui suit est proposé séparément, par écrit, avant tout démarrage.',
      plans: [
        {
          name: 'Un niveau',
          price: 'Sur demande',
          note: '8 semaines',
          features: ['120–160 heures de cours', 'Tout le matériel inclus', 'Certificat à la fin', 'Groupe de 12 max.'],
          featured: false,
          badge: '',
        },
        {
          name: 'Parcours vers B1',
          price: 'Sur demande',
          note: 'A1 → B1, 6 mois',
          features: [
            'Trois niveaux consécutifs',
            'Préparation examen incluse',
            'Une consultation par niveau',
            'Entretien de placement prioritaire',
          ],
          featured: true,
          badge: 'Recommandé',
        },
        {
          name: 'Sprint examen',
          price: 'Sur demande',
          note: '6 semaines',
          features: ['Entraînement au format', 'Deux examens blancs', 'Retour individuel', 'Entretien simulé'],
          featured: false,
          badge: '',
        },
      ],
      pricingNote: 'Les tarifs actuels en XAF et EUR sont confirmés par écrit lors de la consultation gratuite.',
      cta: 'Demander la grille tarifaire',
    },
    cta: {
      eyebrow: 'Test de niveau',
      title: 'Vous ne savez pas où vous situer ?',
      accent: 'Nous allons le découvrir.',
      body: 'Un court échange et un exercice écrit suffisent pour vous placer dans le bon groupe.',
      primary: 'Réserver un test',
      secondary: 'Poser une question',
    },
  },

  ausbildung: {
    seo: {
      title: 'Ausbildung en Allemagne – placement et préparation',
      description:
        'Formation duale en Allemagne : conditions, secteurs, salaire et le parcours DSS du cours d’allemand au contrat signé et au visa.',
    },
    hero: {
      eyebrow: 'Carrière en Allemagne',
      title: 'Gagner en apprenant.',
      accent: 'C’est l’Ausbildung.',
      body: 'Le système dual allemand vous paie dès le premier mois de formation. Avec un B1 certifié, une vraie chance est à portée.',
    },
    intro: {
      eyebrow: 'Le système',
      title: 'Trois ans,',
      accent: 'deux lieux pour apprendre.',
      body: [
        'Une Ausbildung associe une entreprise et une école professionnelle. Vous travaillez trois ou quatre jours par semaine et étudiez la théorie du métier les autres jours. Dès le premier jour, vous êtes salarié avec contrat, salaire et assurance maladie.',
        'La plupart durent trois ans, certaines deux. À la fin, vous obtenez une qualification allemande reconnue – et dans des secteurs comme les soins ou l’électricité, souvent une promesse d’embauche avant même d’avoir terminé.',
      ],
      facts: [
        { label: 'Durée', value: '2–3,5 ans' },
        { label: 'Niveau d’allemand', value: 'B1 minimum' },
        { label: 'Salaire de formation', value: '900–1 300 € / mois' },
        { label: 'Qualification', value: 'Reconnue partout' },
      ],
    },
    sectors: {
      eyebrow: 'Secteurs',
      title: 'Là où l’Allemagne recrute.',
      items: [
        {
          title: 'Soins & santé',
          body: 'La plus forte pénurie du pays, avec le chemin le plus clair vers la résidence permanente.',
          demand: 'Très forte',
        },
        {
          title: 'Technique & IT',
          body: 'Mécatronique, électricité, administration systèmes, développement d’applications.',
          demand: 'Forte',
        },
        {
          title: 'Hôtellerie & gastronomie',
          body: 'Cuisiniers, gestion hôtelière, service – fort dans les régions touristiques.',
          demand: 'Forte',
        },
        {
          title: 'Artisanat & bâtiment',
          body: 'Plomberie, menuiserie, maçonnerie, chauffage et ventilation.',
          demand: 'Stable',
        },
      ],
    },
    steps: {
      eyebrow: 'Le parcours',
      title: 'De Douala',
      accent: 'au contrat.',
      steps: [
        { title: 'Atteindre B1', body: 'Un allemand certifié B1, idéalement B2 pour les soins. Cette étape ne se saute pas.' },
        { title: 'Profil & documents', body: 'CV au format allemand, diplômes, traductions et vérifications de reconnaissance.' },
        { title: 'Matching & entretiens', body: 'Nous approchons les employeurs, préparons l’entretien vidéo et négocions la date de début.' },
        { title: 'Contrat & visa', body: 'Contrat de formation signé, puis dossier de visa Ausbildung et rendez-vous à l’ambassade.' },
        { title: 'Arrivée', body: 'Logement, inscription, assurance et premières semaines au travail – accompagnés.' },
      ],
    },
    requirements: {
      eyebrow: 'Ce qu’il faut',
      title: 'La liste honnête.',
      items: [
        'Un diplôme scolaire, généralement équivalent au Realschulabschluss allemand',
        'Un allemand certifié B1 (B2 pour les professions de santé)',
        'Un CV et une lettre de motivation en allemand',
        'Des traductions reconnues de vos documents',
        'L’acceptation de vivre là où se trouve l’emploi, pas seulement à Berlin',
      ],
      note: 'L’âge n’est pas un critère en Allemagne – nous avons placé des participants de trente et quarante ans.',
      cta: 'Évaluer mes chances',
    },
  },

  studium: {
    seo: {
      title: 'Étudier en Allemagne – admission, reconnaissance, bourses',
      description:
        'Admission universitaire, reconnaissance des diplômes, bourses DAAD et logement : comment DSS accompagne les étudiants vers les universités allemandes.',
    },
    hero: {
      eyebrow: 'Voie académique',
      title: 'Un diplôme allemand,',
      accent: 'sans deviner.',
      body: 'De l’équivalence du baccalauréat au premier ticket de transport – les documents ont un ordre, et nous le connaissons.',
    },
    intro: {
      eyebrow: 'Étudier en Allemagne',
      title: 'Universités publiques,',
      accent: 'frais réduits, exigences élevées.',
      body: [
        'La plupart des universités publiques ne facturent pas de frais de scolarité, seulement une contribution semestrielle d’environ 150–350 € qui inclut souvent les transports. La compétition ne porte pas sur le prix, mais sur l’admission et la reconnaissance.',
        'Nous évaluons vos diplômes selon le système allemand, disons honnêtement si une année de Studienkolleg est nécessaire, et construisons la liste de candidatures autour de vos notes plutôt qu’autour de vos souhaits.',
      ],
    },
    services: {
      eyebrow: 'Ce que nous faisons',
      title: 'Six démarches.',
      items: [
        { title: 'Admission universitaire', body: 'Sélection des cursus et candidature via uni-assist ou directement.' },
        { title: 'Reconnaissance des diplômes', body: 'Vérifications d’équivalence et attestations nécessaires.' },
        { title: 'Bourses', body: 'DAAD, Länder et fondations – selon votre profil et les échéances.' },
        { title: 'Preuve linguistique', body: 'TestDaF, DSH ou Goethe C1, avec préparation intégrée au cours.' },
        { title: 'Logement', body: 'Dossiers Studierendenwerk, colocations et le vrai coût d’une caution.' },
        { title: 'Arrivée & alumni', body: 'Inscription, titre de séjour et un réseau de diplômés déjà sur place.' },
      ],
    },
    timeline: {
      eyebrow: 'Calendrier',
      title: 'Une année réaliste.',
      items: [
        { when: 'Mois 1–6', what: 'Allemand jusqu’à B2/C1, revue des documents, liste des cursus.' },
        { when: 'Mois 6–9', what: 'Candidatures, uni-assist, dossiers de bourse, test de langue.' },
        { when: 'Mois 9–12', what: 'Admission, compte bloqué, assurance, rendez-vous visa.' },
        { when: 'Mois 12+', what: 'Arrivée, inscription, titre de séjour, premier semestre.' },
      ],
      note: 'Les échéances sont fixes et sans pitié. Commencer trop tard est la première raison d’échec d’un bon dossier.',
      cta: 'Planifier ma candidature',
    },
  },

  health: {
    seo: {
      title: 'Professions de santé en Allemagne – soins, gériatrie, assistance',
      description:
        'L’Allemagne manque de personnel de santé. DSS prépare l’allemand pour les soins, la gériatrie, l’assistance dentaire et la PTA, avec reconnaissance et visa.',
    },
    hero: {
      eyebrow: 'Santé',
      title: 'L’Allemagne manque',
      accent: 'de gens comme vous.',
      body: 'Soins, gériatrie, assistance dentaire et pharmaceutique : des métiers avec contrats stables, salaires corrects et voie vers la résidence permanente.',
    },
    intro: {
      eyebrow: 'Pourquoi la santé',
      title: 'Une pénurie qui',
      accent: 'ne disparaîtra pas.',
      body: 'L’Allemagne manque de dizaines de milliers de soignants, et l’écart se creuse chaque année. Pour un professionnel qualifié et germanophone venu de l’étranger, cela signifie le choix : la ville, l’employeur, la spécialisation.',
      points: [
        'Qualification reconnue et contrat souvent permanent',
        'Rémunération dès le premier mois, en formation ou en poste',
        'Voie claire vers le titre de séjour permanent',
        'Reconnaissance (Anerkennung) structurée avec accompagnement linguistique',
      ],
    },
    jobs: {
      eyebrow: 'Métiers',
      title: 'Quatre voies d’entrée.',
      items: [
        { title: 'Soins infirmiers', body: 'Formation reconnue de trois ans, la carrière la plus large du système de santé allemand.', level: 'Allemand B2' },
        { title: 'Gériatrie', body: 'Stable, humain, recherché partout – de la clinique urbaine à la maison rurale.', level: 'B1–B2' },
        { title: 'Assistance dentaire', body: 'Formation de deux ans en cabinet, contact patient et horaires réguliers.', level: 'B1' },
        { title: 'Assistance technico-pharmaceutique', body: 'Pharmacies et laboratoires, travail de laboratoire et de conseil.', level: 'B2' },
      ],
    },
    process: {
      eyebrow: 'Reconnaissance',
      title: 'L’Anerkennung, expliquée.',
      body: 'Les diplômes de santé étrangers doivent être reconnus par l’autorité du Land où vous travaillerez. Cela semble bureaucratique ; c’est faisable quand le dossier est complet dès la première fois.',
      steps: [
        { title: 'Vérification des pièces', body: 'Diplômes, relevés de notes, attestations d’emploi, traductions assermentées.' },
        { title: 'Preuve linguistique', body: 'B2 pour la plupart des métiers de santé, avec test de langue professionnelle.' },
        { title: 'Décision d’équivalence', body: 'L’autorité compare votre formation au standard allemand.' },
        { title: 'Adaptation ou examen', body: 'En cas d’écart : un stage ou un test, que nous préparons.' },
      ],
      cta: 'Parler à un conseiller santé',
    },
  },

  visa: {
    seo: {
      title: 'Visa et arrivée en Allemagne – DSS',
      description:
        'Visa linguistique, Ausbildung, études et travail : préparation des documents, entraînement à l’entretien et accueil à l’arrivée depuis Douala.',
    },
    hero: {
      eyebrow: 'Visa & intégration',
      title: 'Le dossier, c’est le visa.',
      accent: 'Nous le construisons correctement.',
      body: 'La plupart des refus ne sont pas de la malchance. Ce sont des documents manquants, de mauvais formats et des entretiens non préparés. Les trois se corrigent.',
    },
    types: {
      eyebrow: 'Types de visa',
      title: 'Lequel vous concerne.',
      items: [
        {
          title: 'Visa linguistique',
          body: 'Pour un cours intensif en Allemagne, généralement de trois à douze mois.',
          details: ['Inscription au cours', 'Compte bloqué ou garant', 'Assurance maladie'],
        },
        {
          title: 'Visa Ausbildung',
          body: 'Pour un contrat de formation signé – le dossier le plus solide des quatre.',
          details: ['Contrat de formation', 'Certificat B1', 'Preuve de financement'],
        },
        {
          title: 'Visa étudiant',
          body: 'Pour une admission universitaire, y compris Studienkolleg si nécessaire.',
          details: ['Lettre d’admission', 'Compte bloqué', 'Relevés académiques'],
        },
        {
          title: 'Visa de travail',
          body: 'Pour un professionnel qualifié avec diplôme reconnu et offre d’emploi.',
          details: ['Contrat de travail', 'Attestation de reconnaissance', 'Diplôme'],
        },
      ],
    },
    process: {
      eyebrow: 'Préparation',
      title: 'Ce que nous faisons avant',
      accent: 'votre file d’attente à l’ambassade.',
      steps: [
        { title: 'Audit du dossier', body: 'Nous vérifions chaque pièce contre la liste actuelle – pas celle de l’an dernier.' },
        { title: 'Traductions', body: 'Traductions assermentées et copies certifiées, au format accepté.' },
        { title: 'Preuve financière', body: 'Compte bloqué, garant ou lettre de préfinancement, correctement rédigée.' },
        { title: 'Entraînement entretien', body: 'Deux séances, en allemand, avec les questions réellement posées.' },
        { title: 'Jour du rendez-vous', body: 'Quoi apporter, dans quel ordre, et comment répondre au fameux « pourquoi l’Allemagne ».' },
      ],
    },
    arrival: {
      eyebrow: 'Après l’atterrissage',
      title: 'Le premier mois',
      accent: 'est le vrai test.',
      items: [
        { title: 'Anmeldung', body: 'Déclarer son adresse – la clé qui ouvre tout le reste.' },
        { title: 'Compte bancaire', body: 'Un compte allemand, et comment débloquer un compte bloqué.' },
        { title: 'Assurance maladie', body: 'Inscription à une caisse publique, avec les pièces qui accélèrent.' },
        { title: 'Logement', body: 'Chambre temporaire, bail, caution, et à quoi ressemble une arnaque.' },
      ],
      cta: 'Demander l’accompagnement',
    },
  },

  stories: {
    seo: {
      title: 'Témoignages – participants DSS en Allemagne',
      description:
        'Infirmiers à Munich, ingénieurs à Berlin, assistante dentaire à Hambourg : des parcours construits après avoir appris l’allemand chez DSS.',
    },
    hero: {
      eyebrow: 'Témoignages',
      title: 'La preuve',
      accent: 'travaille déjà.',
      body: 'Quelques-uns des milliers de personnes qui ont commencé dans une salle à Deido.',
    },
    items: [
      {
        quote:
          'Je suis arrivé avec le français de l’école et zéro allemand. Quatorze mois plus tard j’étais à Munich, en uniforme, à mon premier service. Le cours était dur et l’équipe ne l’a jamais caché.',
        name: 'Mohamed K.',
        origin: 'Maroc',
        role: 'Infirmier, Munich',
        year: '2021',
      },
      {
        quote:
          'Mes diplômes ont été refusés deux fois avant que la DSS ne les vérifie. La troisième candidature a marché. Je suis en quatrième semestre à la TU Berlin.',
        name: 'Amara S.',
        origin: 'Sénégal',
        role: 'Génie mécanique, TU Berlin',
        year: '2022',
      },
      {
        quote:
          'L’entraînement à l’entretien, c’est ce que je n’avais pas anticipé. Ils ont posé les mêmes questions que le consulat. J’ai répondu calmement.',
        name: 'Fatima N.',
        origin: 'Tunisie',
        role: 'Assistante dentaire, Hambourg',
        year: '2023',
      },
      {
        quote:
          'J’avais 34 ans et je pensais que c’était trop tard. La DSS m’a dit que l’âge n’est pas un critère en Allemagne. Ils avaient raison.',
        name: 'Jean-Pierre M.',
        origin: 'Cameroun',
        role: 'Électricien, Leipzig',
        year: '2023',
      },
      {
        quote:
          'Ma conseillère a répondu à 23 h quand mon vol a été annulé. Ce n’est écrit dans aucun contrat. C’est simplement qui ils sont.',
        name: 'Aissatou B.',
        origin: 'Guinée',
        role: 'Gestion hôtelière, Cologne',
        year: '2024',
      },
      {
        quote:
          'Le préfinancement est la seule raison pour laquelle j’ai pu commencer. Je l’ai remboursé en huit mois une fois en poste.',
        name: 'Ibrahim T.',
        origin: 'Tchad',
        role: 'Aide-soignant, Hanovre',
        year: '2024',
      },
    ],
    cta: {
      title: 'Votre histoire',
      accent: 'est la prochaine.',
      body: 'Elle commence par une conversation, pas par un paiement.',
      primary: 'Consultation gratuite',
      secondary: 'Lire le journal',
    },
  },

  blog: {
    seo: {
      title: 'Journal – allemand, visa et vie en Allemagne',
      description:
        'Articles pratiques de DSS sur les niveaux d’allemand, les changements de visa, les salaires en Ausbildung et l’arrivée réelle en Allemagne.',
    },
    hero: {
      eyebrow: 'Journal',
      title: 'Notes des',
      accent: 'deux côtés du voyage.',
      body: 'Des guides en langage clair, écrits par ceux qui répondent au téléphone.',
    },
    readTime: 'min de lecture',
    posts: [
      {
        slug: 'b1-certificate',
        tag: 'Cours d’allemand',
        date: '2026-09-18',
        title: 'Le B1 n’est pas un papier. C’est une porte.',
        excerpt:
          'Pourquoi le certificat B1 décide plus de votre avenir allemand que tout autre document, et ce qu’il faut vraiment pour le réussir.',
        body: [
          'Au niveau B1, l’allemand cesse d’être une matière pour devenir un outil. Vous pouvez suivre une conversation entre deux autres personnes, écrire une réclamation au propriétaire et comprendre la lettre du service des étrangers. C’est aussi le minimum légal pour la plupart des formations et pour le visa linguistique.',
          'Ce que les examinateurs testent vraiment n’est pas la taille du vocabulaire. C’est votre capacité à tenir une position pendant quatre-vingt-dix secondes sans retomber en mots isolés, à comprendre une annonce courte entendue une seule fois, et à écrire un texte avec un début, un milieu et une demande à la fin.',
          'Nos groupes B1 passent un tiers du temps exactement là-dessus : parler sous une légère pression, avec un retour dans la même séance. La grammaire compte, mais la grammaire seule n’a jamais fait passer quelqu’un de A2 à B1. Utiliser mal la langue, à voix haute, si.',
        ],
      },
      {
        slug: 'visa-2026',
        tag: 'Visa',
        date: '2026-08-04',
        title: 'Ce qui a changé dans la procédure de visa – et ce qui n’a pas changé',
        excerpt:
          'La loi sur l’immigration qualifiée a accéléré certaines voies. Les fondamentaux sont restés exactement où ils étaient.',
        body: [
          'L’Allemagne a facilité l’entrée des professionnels qualifiés, et les changements sont réels : la reconnaissance des diplômes étrangers s’est accélérée dans plusieurs Länder, et le seuil de la Carte bleue européenne a bougé. Ce qui n’a pas changé, c’est la raison pour laquelle la plupart des dossiers échouent.',
          'Les dossiers échouent sur les choses ordinaires. Une traduction assermentée manquante. Un compte bloqué ouvert trop tard. Une lettre de motivation copiée d’un modèle qui ne dit rien du candidat. Un certificat expiré pendant que le dossier attendait.',
          'Lisez la liste actuelle de la mission où vous déposerez, pas une version de forum datant de 2022. Puis relisez-la avec quelqu’un qui n’a aucun intérêt à vous dire ce que vous voulez entendre.',
        ],
      },
      {
        slug: 'first-month',
        tag: 'Arrivée',
        date: '2026-06-22',
        title: 'Votre premier mois en Allemagne, dans le bon ordre',
        excerpt:
          'Anmeldung, banque, assurance, logement. Faire ces quatre choses dans le mauvais ordre coûte des semaines.',
        body: [
          'L’enregistrement de l’adresse – l’Anmeldung – vient en premier, et presque tout le reste en dépend. Il faut un rendez-vous au Bürgeramt, une attestation du propriétaire et de la patience. Prenez le rendez-vous la semaine de votre arrivée, pas celle où vous vous sentez installé.',
          'Avec le certificat d’enregistrement, vous ouvrez un compte allemand et débloquez le compte bloqué. Avec un compte et un contrat de travail ou de formation, l’inscription à l’assurance maladie devient simple sur le plan administratif au lieu de mystérieuse.',
          'Le logement est le jeu long. Chambres temporaires, caution pouvant atteindre trois loyers froids, et un marché qui demande souvent des pièces que vous n’avez pas encore. Commencez avant de partir, prévoyez un déménagement, et n’envoyez jamais une caution pour un logement que vous n’avez pas vu ou vérifié.',
        ],
      },
    ],
  },

  contact: {
    seo: {
      title: 'Contact DSS – consultation gratuite à Douala ou en ligne',
      description:
        'Parlez à DSS des cours d’allemand, de l’Ausbildung, des études ou du visa. Deido, Douala (immeuble SCB), WhatsApp +237 689 337 992, réponse du lundi au vendredi.',
    },
    hero: {
      eyebrow: 'Contact',
      title: 'Dites-nous où',
      accent: 'vous voulez arriver.',
      body: 'Une conversation gratuite et sans hâte. Aucune obligation, aucune pression, et une réponse honnête sur vos chances.',
    },
    form: {
      title: 'Écrivez-nous',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'E-mail',
      phone: 'Téléphone / WhatsApp',
      interest: 'Je suis intéressé(e) par',
      interests: [
        'Cours d’allemand',
        'Ausbildung en Allemagne',
        'Études en Allemagne',
        'Professions de santé',
        'Visa & intégration',
        'DSS Car',
      ],
      message: 'Message',
      messagePlaceholder: 'Où en êtes-vous, et où voulez-vous arriver ?',
      consent: 'J’accepte que DSS me contacte au sujet de ma demande.',
      submit: 'Envoyer le message',
    },
    details: {
      title: 'Nous trouver',
      emailLabel: 'E-mail',
      emailValue: 'Kontakt.deutschesprache@gmail.com',
      phoneLabel: 'Téléphone / WhatsApp',
      phoneValues: ['+237 689 337 992', '+49 177 448 0274'],
      hoursLabel: 'Horaires',
      hoursValue: 'Lundi – vendredi, 8h00 – 21h00',
      addressLabel: 'Adresse',
      addressValue: 'Deido, en face de la boulangerie COAF, immeuble SCB – Douala, Cameroun',
      whatsappCta: 'Écrire sur WhatsApp',
      responseNote: 'Nous répondons sous un jour ouvré.',
    },
  },

  cars: {
    seo: {
      title: 'DSS Car – location premium en Allemagne, bientôt',
      description:
        'DSS Car prépare un service premium de location de voitures en Allemagne : véhicules sélectionnés, conditions transparentes, le même soin depuis 2014.',
    },
    hero: {
      eyebrow: 'DSS Car · Nouveau projet',
      title: 'Arrivez comme',
      accent: 'vous l’aviez imaginé.',
      body: 'Un service premium de location de voitures pour l’Allemagne, par l’équipe qui y accompagne des gens depuis dix ans.',
      badge: 'Bientôt',
      cta: 'Manifester mon intérêt',
      secondary: 'Voir la vision',
      image: '/images/car-hero.jpg',
      alt: 'Une berline premium sombre sur une route allemande calme au crépuscule',
    },
    manifesto: {
      eyebrow: 'Pourquoi des voitures',
      title: 'Vous avez mis des années',
      accent: 'à arriver.',
      body: [
        'Les premières semaines dans un nouveau pays sont faites de petits trajets : la mairie à huit heures, la visite chez l’employeur à quatorze, une visite d’appartement à l’autre bout de la ville. Les transports publics sont excellents, et parfois, malgré tout, insuffisants.',
        'DSS Car louera des véhicules entretenus et vraiment haut de gamme. Pas la flotte la moins chère, pas une application sans visage. Remis en main propre, expliqué correctement, rendu sans facture surprise.',
        'Le même principe que l’école : une seule exigence, clairement énoncée, tenue.',
      ],
    },
    pillars: {
      eyebrow: 'L’exigence',
      title: 'Quatre engagements.',
      items: [
        { title: 'Flotte sélectionnée', body: 'Peu de véhicules, chacun préparé et contrôlé avant chaque remise.' },
        { title: 'Conditions honnêtes', body: 'Caution, franchise et politique carburant expliquées avant de signer, dans votre langue.' },
        { title: 'Partout en Allemagne', body: 'Des points de retrait dans les villes où nos participants arrivent réellement.' },
        { title: 'Un humain, pas un bot', body: 'Quelqu’un qui répond au téléphone et connaît la voiture réservée.' },
      ],
    },
    fleet: {
      eyebrow: 'Aperçu de la flotte',
      title: 'Ce que nous préparons.',
      note: 'Catégories indicatives – les véhicules définitifs sont en cours de sélection.',
      items: [
        { name: 'Berline executive', body: 'Pour l’arrivée, les rendez-vous et la première impression professionnelle.', seats: '4 places', transmission: 'Automatique' },
        { name: 'Break', body: 'De la place pour deux valises et une nouvelle vie.', seats: '5 places', transmission: 'Automatique' },
        { name: 'Compact premium', body: 'Agilité urbaine, parkings souterrains, escapades du week-end.', seats: '5 places', transmission: 'Automatique' },
        { name: 'Électrique', body: 'Silencieux, rapide et moins coûteux à l’usage sur les routes allemandes.', seats: '5 places', transmission: 'Automatique' },
      ],
    },
    timeline: {
      eyebrow: 'Feuille de route',
      title: 'Où nous en sommes.',
      items: [
        { when: 'Maintenant', what: 'Sélection des véhicules, partenaires d’assurance, conditions.' },
        { when: 'Ensuite', what: 'Flotte pilote dans une ville allemande, sur invitation.' },
        { when: 'Puis', what: 'Réservation ouverte, deuxième ville, location longue durée pour les participants.' },
      ],
    },
    interest: {
      title: 'Soyez le premier au volant.',
      body: 'Laissez votre e-mail : nous écrirons une fois, à l’ouverture des réservations. Rien d’autre.',
      placeholder: 'vous@exemple.fr',
      cta: 'Me prévenir',
      success: 'Vous êtes sur la liste. Nous écrirons une fois, et une seule.',
      privacy: 'Un e-mail au lancement. Pas de newsletter, aucune revente.',
    },
  },

  legal: {
    imprint: {
      title: 'Impressum',
      seoTitle: 'Impressum – DSS Deutsche SprachSchule',
      seoDescription: 'Mentions légales et informations sur l’éditeur de dss-institut.com.',
      body: [
        'DSS Deutsche SprachSchule\nDeido, en face de la boulangerie COAF, immeuble SCB\nDouala, Cameroun',
        'Contact : Kontakt.deutschesprache@gmail.com · +237 689 337 992',
        'Responsable du contenu : DSS Deutsche SprachSchule, Douala. Ce site est une proposition de refonte ; les données de l’entreprise, le numéro d’immatriculation et les informations de TVA doivent être confirmés par DSS avant publication.',
      ],
    },
    privacy: {
      title: 'Datenschutz',
      seoTitle: 'Datenschutz – DSS Deutsche SprachSchule',
      seoDescription: 'Comment DSS traite les données personnelles sur ce site.',
      body: [
        'Ce site ne collecte que ce que vous nous envoyez. Le formulaire transmet les champs remplis à notre équipe pour que nous puissions répondre à votre demande.',
        'Aucun cookie publicitaire n’est posé et aucun outil d’analyse tiers ne fonctionne sur ce site. Votre choix de langue est conservé dans un cookie interne pour que le site s’ouvre dans la langue choisie.',
        'L’assistant répond uniquement à partir du contenu publié sur ce site. Vos messages ne sont pas conservés après la génération de la réponse.',
        'Pour la suppression de vos données, écrivez à Kontakt.deutschesprache@gmail.com.',
      ],
    },
    terms: {
      title: 'AGB',
      seoTitle: 'AGB – DSS Deutsche SprachSchule',
      seoDescription: 'Conditions générales des cours et services de conseil DSS.',
      body: [
        'L’inscription devient contraignante lorsque les frais sont confirmés par écrit et le premier versement effectué. Les places sont attribuées dans l’ordre de paiement.',
        'Les frais de cours, de placement et de conseil visa sont proposés séparément et confirmés par écrit avant tout démarrage. Aucun service de conseil n’est inclus silencieusement dans des frais de cours.',
        'Une annulation avant la première séance est remboursée moins des frais administratifs. Ensuite, les frais ne sont pas remboursables, mais la place peut être transférée une fois à une autre session.',
        'DSS assure préparation et accompagnement. Les décisions de visa, d’admission et d’emploi appartiennent aux autorités et aux employeurs et ne peuvent être garanties.',
      ],
    },
  },

  notFound: {
    title: 'Cette page est partie en Allemagne sans nous.',
    body: 'L’adresse n’existe plus, ou n’a jamais existé. Le retour est court.',
    cta: 'Retour à l’accueil',
    secondary: 'Voir les programmes',
  },

  error: {
    title: 'Quelque chose nous a interrompus.',
    body: 'Une erreur inattendue a empêché cette page de charger. Vous n’y êtes pour rien.',
    cta: 'Réessayer',
    secondary: 'Retour à l’accueil',
  },
}
