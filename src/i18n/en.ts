/**
 * English is the source of truth for the dictionary shape.
 * German and French are typed against `Dictionary`, so a missing key fails the build.
 */
export const en = {
  meta: {
    siteName: 'DSS Deutsche SprachSchule',
    shortName: 'DSS',
    tagline: 'German language, Ausbildung and study placement — from Douala to Germany.',
    localeName: 'English',
    localeShort: 'EN',
  },

  nav: {
    home: 'Home',
    about: 'About',
    offers: 'Programmes',
    courses: 'German courses',
    ausbildung: 'Ausbildung',
    studium: 'Studium',
    health: 'Healthcare careers',
    visa: 'Visa & arrival',
    stories: 'Success stories',
    blog: 'Journal',
    contact: 'Contact',
    cars: 'DSS Car',
    cta: 'Book a consultation',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
  },

  common: {
    learnMore: 'Learn more',
    readMore: 'Read more',
    allProgrammes: 'All programmes',
    viewAll: 'View all',
    backHome: 'Back to home',
    comingSoon: 'Coming soon',
    soon: 'Soon',
    whatsapp: 'WhatsApp',
    email: 'Email',
    phone: 'Phone',
    hours: 'Opening hours',
    address: 'Address',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you — we will be in touch shortly.',
    formError: 'That did not go through. Please try again or write to us directly.',
    required: 'Required',
    optional: 'optional',
    apply: 'Apply now',
    start: 'Start now',
    since: 'Since 2014',
    scroll: 'Scroll',
    next: 'Next',
    previous: 'Previous',
    slide: 'Slide',
    of: 'of',
    loading: 'Loading',
    retry: 'Try again',
    somethingWentWrong: 'Something went wrong',
    chatTitle: 'DSS Assistant',
    chatIntro:
      'Ask about courses, visa steps, fees or arriving in Germany. I answer only from what is published on this site.',
    chatPlaceholder: 'Ask a question…',
    chatSend: 'Send',
    chatThinking: 'Looking it up…',
    chatSources: 'Based on',
    chatFallback:
      'I do not have that on the site yet. Write to us at Kontakt.deutschesprache@gmail.com or message us on WhatsApp and a human will answer.',
    chatDisclaimer: 'Answers come from DSS content. For binding advice, speak with an adviser.',
    chatSuggestions: [
      'Which German level do I need for Ausbildung?',
      'What does the pre-financing programme cover?',
      'How long does the visa process take?',
    ],
  },

  home: {
    seo: {
      title: 'DSS — Learn German. Arrive in Germany.',
      description:
        'German courses A1–C2, Ausbildung and university placement, visa support and arrival coaching from Douala, Cameroon. 5,000+ participants, 10+ years, one team beside you.',
    },
    hero: {
      slides: [
        {
          kicker: 'German language school · Douala & online',
          title: 'Your way to Germany',
          accent: 'starts with one sentence.',
          body: 'We teach the language, then walk with you through Ausbildung, university and the visa office — until you land on your feet in Germany.',
          cta: 'Start your application',
          href: '/contact',
          image: '/images/hero-classroom.jpg',
          alt: 'A DSS German class in Douala with a teacher writing on the board',
        },
        {
          kicker: 'A1 to C2 · Goethe-aligned',
          title: 'Language first.',
          accent: 'Then a career.',
          body: 'Eight-week levels, small groups, and exam preparation that actually matches what the Goethe and telc examiners ask.',
          cta: 'See the levels',
          href: '/courses',
          image: '/images/hero-learning.jpg',
          alt: 'Students working through a German exercise book together',
        },
        {
          kicker: 'One team, both countries',
          title: 'We stay until you',
          accent: 'feel at home.',
          body: 'Registration office, bank account, health insurance, a room. Our advisers in Douala and Germany handle the first months with you.',
          cta: 'Meet us',
          href: '/about',
          image: '/images/hero-arrival.jpg',
          alt: 'A student arriving at a German train station with a suitcase',
        },
      ],
      statsLabel: 'DSS in numbers',
      scrollCue: 'Scroll to explore',
    },
    stats: [
      { value: '5,000+', label: 'Participants placed', note: 'since 2014' },
      { value: '10+', label: 'Years of experience', note: 'Douala & Germany' },
      { value: '30+', label: 'Nationalities', note: 'one classroom' },
      { value: 'A1–C2', label: 'Every level', note: 'Goethe-aligned' },
    ],
    intro: {
      eyebrow: 'Who we are',
      title: 'A language school that behaves like',
      accent: 'a family abroad.',
      body: [
        'DSS Deutsche SprachSchule has spent more than a decade doing one thing: getting people from Cameroon and across West Africa into German classrooms, apprenticeships and lecture halls — properly, legally, and with someone to call when the paperwork gets strange.',
        'We are not a visa agency with a language course attached. We are teachers and advisers who built the rest of the process because our students kept asking for it.',
      ],
      pillars: [
        {
          title: 'Certified teaching',
          body: 'Teachers trained to European standards, teaching from the same syllabi the exams are built on.',
        },
        {
          title: 'Thirty nationalities',
          body: 'A classroom where German is the only shared language — which is exactly the point.',
        },
        {
          title: 'One adviser, start to finish',
          body: 'The person who signs you up is the person who answers your call in Munich.',
        },
      ],
      cta: 'Get in touch',
    },
    programmes: {
      eyebrow: 'Programmes',
      title: 'Three doors.',
      accent: 'One language.',
      intro: 'Most people arrive for the course and stay for the placement. Choose where you are starting.',
      items: [
        {
          level: 'A1 / A2',
          title: 'Foundations',
          body: 'Start from zero. Everyday vocabulary, first full sentences, grammar that finally clicks.',
          duration: '8 weeks',
          format: 'On site & online',
          href: '/courses',
          featured: false,
          badge: '',
        },
        {
          level: 'B1 / B2',
          title: 'The working level',
          body: 'The threshold for Ausbildung. Exam-focused, with interview practice built into every week.',
          duration: '8 weeks',
          format: 'On site & online',
          href: '/courses',
          featured: true,
          badge: 'Most chosen',
        },
        {
          level: 'C1',
          title: 'University & professions',
          body: 'For admission, regulated health professions and the German your future colleagues actually speak.',
          duration: '8 weeks',
          format: 'On site & online',
          href: '/courses',
          featured: false,
          badge: '',
        },
      ],
    },
    pathway: {
      eyebrow: 'The DSS pathway',
      title: 'Four steps,',
      accent: 'no surprises.',
      body: 'We tell you at the start what each stage costs, how long it takes and what can go wrong. Then we do it with you.',
      steps: [
        { title: 'German course', body: 'Reach a certified B1 — the legal floor for most apprenticeships.' },
        { title: 'Application & matching', body: 'We shortlist employers and universities that fit your profile and your grades.' },
        { title: 'Visa & departure', body: 'Documents, appointment preparation, embassy day, flight.' },
        { title: 'Arrival & integration', body: 'Anmeldung, bank, insurance, housing — with an adviser on the ground.' },
      ],
      cta: 'See the visa process',
    },
    car: {
      eyebrow: 'New venture',
      title: 'DSS Car',
      accent: 'is on the road.',
      body: 'The same standard of care, now for people who want to move through Germany the way they arrived — calmly, and in something worth driving. A premium car rental service is in preparation.',
      cta: 'Follow the launch',
      badge: 'Coming soon',
    },
    voices: {
      eyebrow: 'Voices',
      title: 'People who',
      accent: 'made it.',
      items: [
        {
          quote:
            'After the B2 course I started my training as a nurse in Munich. DSS was still answering my messages six months later.',
          name: 'Mohamed K.',
          origin: 'Morocco',
          role: 'Nurse, Munich',
        },
        {
          quote:
            'They walked me from my first German lesson to admission at TU Berlin. I never once had to guess what the next document was.',
          name: 'Amara S.',
          origin: 'Senegal',
          role: 'Mechanical engineering, TU Berlin',
        },
        {
          quote:
            'The visa advice was the difference. Three months, everything prepared, no rejected application.',
          name: 'Fatima N.',
          origin: 'Tunisia',
          role: 'Dental assistant, Hamburg',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'The things people ask us first.',
      items: [
        {
          q: 'How much German do I need before I can start?',
          a: 'None. Most participants begin at A1. For an Ausbildung you will need a certified B1, and for most university programmes C1 — we plan backwards from that date.',
        },
        {
          q: 'Do you guarantee a visa?',
          a: 'No one honestly can. What we guarantee is a complete, correctly prepared file and interview preparation — the two things that decide most cases.',
        },
        {
          q: 'Can I study while I work?',
          a: 'Yes. We run evening and weekend groups, plus live online classes for participants who are not in Douala.',
        },
        {
          q: 'What does the pre-financing programme cover?',
          a: 'Administrative accompaniment, Ausbildung and university placement, file preparation, visa assistance and arrival support. You pay an initial contribution, then repay gradually once you are earning in Germany.',
        },
        {
          q: 'Where are you based?',
          a: 'Deido, opposite the COAF bakery, in the SCB building in Douala, Cameroon. Classes are also taught online, and we have advisers in Germany.',
        },
        {
          q: 'Is the consultation really free?',
          a: 'Yes. The first conversation and the assessment of your file cost nothing. You only commit when you know the plan and the price.',
        },
      ],
    },
    cta: {
      eyebrow: 'Next intake',
      title: 'The next course starts soon.',
      accent: 'Save your place.',
      body: 'Tell us where you are and what you want to reach. We will come back with a plan, a price and a date.',
      primary: 'Book a free consultation',
      secondary: 'Message on WhatsApp',
    },
  },

  about: {
    seo: {
      title: 'About DSS — a language school built around people',
      description:
        'Founded in Douala in 2014, DSS Deutsche SprachSchule teaches German A1–C2 and accompanies participants through Ausbildung, university, visa and arrival in Germany.',
    },
    hero: {
      eyebrow: 'About us',
      title: 'We started with one classroom',
      accent: 'and a long waiting list.',
      body: 'Ten years later the classroom is bigger, the waiting list is gone, and the promise has not changed.',
    },
    story: {
      eyebrow: 'Our story',
      title: 'German, taught by people who',
      accent: 'have made the move.',
      body: [
        'In 2014 a small group of teachers in Deido began teaching German to neighbours who wanted to study in Germany but could not find a course that took them seriously. Word travelled faster than the timetable could hold.',
        'What those first students needed was never only grammar. They needed someone to read a rejection letter, to explain which certificate the embassy wanted, to say plainly that an Ausbildung in nursing would suit them better than a degree in law.',
        'So DSS grew into both halves: a language school with real teaching standards, and an advisory office that handles the file. Today participants come from more than thirty countries, and our advisers sit in Douala and in Germany.',
      ],
      signature: 'The DSS team, Douala',
    },
    values: {
      eyebrow: 'What we hold to',
      title: 'Four rules we do not bend.',
      items: [
        {
          title: 'Straight answers',
          body: 'If a profile will not pass, we say so before you spend money. A no from us is cheaper than a rejection from an embassy.',
        },
        {
          title: 'Teaching that holds up',
          body: 'Lessons are built on the syllabi the exams are built on. No shortcuts, no memorised phrases without grammar behind them.',
        },
        {
          title: 'One file, one owner',
          body: 'One adviser follows your case from first call to arrival. You never repeat your story to a new stranger.',
        },
        {
          title: 'Care after the landing',
          body: 'The contract ends at departure; the relationship does not. The first months in Germany are usually the hardest.',
        },
      ],
    },
    numbers: [
      { value: '2014', label: 'Founded in Douala' },
      { value: '5,000+', label: 'Participants guided' },
      { value: '30+', label: 'Nationalities taught' },
      { value: '2', label: 'Countries, one team' },
    ],
    team: {
      eyebrow: 'The team',
      title: 'Teachers, advisers, and one',
      accent: 'very patient office.',
      body: 'Portraits and full profiles of every adviser are being prepared for this page.',
      roles: [
        { role: 'School leadership', note: 'Douala' },
        { role: 'German faculty', note: 'A1–C2' },
        { role: 'Placement & visa advisory', note: 'Douala' },
        { role: 'Arrival support', note: 'Germany' },
      ],
    },
  },

  courses: {
    seo: {
      title: 'German courses A1–C2 in Douala and online',
      description:
        'Eight-week German levels from A1 to C1 with certified teachers, small groups, Goethe and telc exam preparation, on site in Douala or live online.',
    },
    hero: {
      eyebrow: 'German courses',
      title: 'From Guten Tag',
      accent: 'to a signed contract.',
      body: 'Six levels, eight weeks each, taught in small groups by certified teachers. On site in Deido or live online.',
    },
    levels: {
      eyebrow: 'Levels',
      title: 'What you can do at each stage.',
      items: [
        {
          code: 'A1',
          title: 'First contact',
          body: 'Introduce yourself, order, ask directions, handle a simple conversation about your day.',
          hours: '120 hours',
        },
        {
          code: 'A2',
          title: 'Everyday life',
          body: 'Describe your background, manage appointments, understand short letters and notices.',
          hours: '120 hours',
        },
        {
          code: 'B1',
          title: 'The threshold',
          body: 'The legal minimum for most apprenticeships. Narrate, complain, negotiate, understand the news.',
          hours: '160 hours',
        },
        {
          code: 'B2',
          title: 'Professional',
          body: 'Argue a position, follow a technical discussion, write a proper application.',
          hours: '160 hours',
        },
        {
          code: 'C1',
          title: 'University & regulated professions',
          body: 'Academic reading, medical and legal vocabulary, presentations without notes.',
          hours: '160 hours',
        },
        {
          code: 'C2',
          title: 'Near-native',
          body: 'Nuance, idiom, register. For teaching, translation and senior professional roles.',
          hours: '160 hours',
        },
      ],
    },
    formats: {
      eyebrow: 'Formats',
      title: 'How the teaching works.',
      items: [
        {
          title: 'Small groups',
          body: 'Maximum twelve participants, so everyone speaks in every session.',
          detail: 'On site, Deido',
        },
        {
          title: 'Live online',
          body: 'Same teacher, same syllabus, for participants outside Douala.',
          detail: 'Zoom, recorded',
        },
        {
          title: 'Exam preparation',
          body: 'Six weeks focused on the Goethe or telc format, with timed mock exams.',
          detail: 'B1 · B2 · C1',
        },
        {
          title: 'One-to-one',
          body: 'For visa interview preparation or a fast track to a specific deadline.',
          detail: 'By arrangement',
        },
      ],
    },
    pricing: {
      eyebrow: 'Fees',
      title: 'Clear prices.',
      accent: 'No surprises later.',
      body: 'Course fees are published at enrolment, and the advisory work that follows is quoted separately, in writing, before anything begins.',
      plans: [
        {
          name: 'Single level',
          price: 'On request',
          note: '8 weeks',
          features: ['120–160 teaching hours', 'All materials included', 'Certificate at the end', 'Group of max. 12'],
          featured: false,
          badge: '',
        },
        {
          name: 'Path to B1',
          price: 'On request',
          note: 'A1 → B1, 6 months',
          features: [
            'Three consecutive levels',
            'Exam preparation included',
            'One advisory session per level',
            'Priority placement interview',
          ],
          featured: true,
          badge: 'Recommended',
        },
        {
          name: 'Exam sprint',
          price: 'On request',
          note: '6 weeks',
          features: ['Format training', 'Two timed mock exams', 'Individual feedback', 'Interview practice'],
          featured: false,
          badge: '',
        },
      ],
      pricingNote: 'Current fees in XAF and EUR are confirmed in writing at the free consultation.',
      cta: 'Request the fee sheet',
    },
    cta: {
      eyebrow: 'Placement test',
      title: 'Not sure where you belong?',
      accent: 'We will find out.',
      body: 'A short conversation and a written placement task is enough for us to put you in the right group.',
      primary: 'Book a placement',
      secondary: 'Ask a question',
    },
  },

  ausbildung: {
    seo: {
      title: 'Ausbildung in Germany — placement and preparation',
      description:
        'Dual vocational training in Germany: requirements, sectors, salary, and the DSS route from German course to signed apprenticeship contract and visa.',
    },
    hero: {
      eyebrow: 'Career in Germany',
      title: 'Earn while you learn.',
      accent: 'That is Ausbildung.',
      body: 'Germany’s dual system pays you from the first month of training. With certified B1 German, a real chance is within reach.',
    },
    intro: {
      eyebrow: 'The system',
      title: 'Three years,',
      accent: 'two places to learn.',
      body: [
        'An Ausbildung combines a company and a vocational school. You work three or four days a week and study the theory behind the trade on the others. From day one you are an employee with a contract, a salary and health insurance.',
        'Most programmes last three years, some two. At the end you hold a recognised German qualification — and in sectors like nursing and electrical trades, an offer of permanent work before you finish.',
      ],
      facts: [
        { label: 'Duration', value: '2–3.5 years' },
        { label: 'German level', value: 'B1 minimum' },
        { label: 'Training salary', value: '€900–1,300 / month' },
        { label: 'Qualification', value: 'Recognised nationwide' },
      ],
    },
    sectors: {
      eyebrow: 'Sectors',
      title: 'Where Germany is hiring.',
      items: [
        {
          title: 'Nursing & health',
          body: 'The largest shortage in the country, with the clearest path to permanent residence.',
          demand: 'Very high',
        },
        {
          title: 'Technics & IT',
          body: 'Mechatronics, electrical, systems administration, application development.',
          demand: 'High',
        },
        {
          title: 'Hotel & gastronomy',
          body: 'Chefs, hotel management, restaurant service — strong in tourism regions.',
          demand: 'High',
        },
        {
          title: 'Craft & construction',
          body: 'Plumbing, carpentry, masonry, heating and ventilation.',
          demand: 'Steady',
        },
      ],
    },
    steps: {
      eyebrow: 'The route',
      title: 'From Douala',
      accent: 'to a contract.',
      steps: [
        { title: 'Reach B1', body: 'Certified German at B1, ideally B2 for nursing. This is the step that cannot be skipped.' },
        { title: 'Profile & documents', body: 'CV in German format, certificates, translations and recognition checks.' },
        { title: 'Matching & interviews', body: 'We approach employers, prepare you for the video interview, and negotiate the start date.' },
        { title: 'Contract & visa', body: 'Signed training contract, then the Ausbildungsvisum file and embassy appointment.' },
        { title: 'Arrival', body: 'Housing, registration, insurance and the first weeks at work — with support.' },
      ],
    },
    requirements: {
      eyebrow: 'What you need',
      title: 'The honest list.',
      items: [
        'A school-leaving certificate, generally equivalent to the German Realschulabschluss',
        'Certified German at B1 (B2 for health professions)',
        'A CV and motivation letter in German',
        'Recognised translations of your documents',
        'Willingness to live where the job is, not only in Berlin',
      ],
      note: 'Age is not a criterion in Germany — we have placed participants in their thirties and forties.',
      cta: 'Check my chances',
    },
  },

  studium: {
    seo: {
      title: 'Study in Germany — admission, recognition and scholarships',
      description:
        'University admission, credential recognition, DAAD scholarships and housing: how DSS guides students from Cameroon and West Africa into German universities.',
    },
    hero: {
      eyebrow: 'Academic route',
      title: 'A German degree,',
      accent: 'without the guesswork.',
      body: 'From Hochschulzugangsberechtigung to your first semester ticket — the paperwork has an order, and we know it.',
    },
    intro: {
      eyebrow: 'Studying in Germany',
      title: 'Public universities,',
      accent: 'low fees, high standards.',
      body: [
        'Most German public universities charge no tuition, only a semester contribution of roughly €150–350 that usually includes public transport. The competitive part is not the price — it is admission and recognition.',
        'We assess your certificates against the German system, tell you honestly whether a Studienkolleg year is needed, and build the application list around your grades rather than around wishful thinking.',
      ],
    },
    services: {
      eyebrow: 'What we do',
      title: 'Six things we handle.',
      items: [
        { title: 'University admission', body: 'Programme shortlisting and application through uni-assist or direct portals.' },
        { title: 'Credential recognition', body: 'Equivalence checks and the statements your certificates need.' },
        { title: 'Scholarships', body: 'DAAD, state and foundation funding — matched to your profile and deadlines.' },
        { title: 'Language proof', body: 'TestDaF, DSH or Goethe C1, with preparation built into the course.' },
        { title: 'Housing', body: 'Studierendenwerk applications, shared flats, and what a deposit really costs.' },
        { title: 'Arrival & alumni', body: 'Enrolment, residence permit, and a network of graduates already there.' },
      ],
    },
    timeline: {
      eyebrow: 'Timeline',
      title: 'A realistic year.',
      items: [
        { when: 'Months 1–6', what: 'German to B2/C1, document review, programme shortlist.' },
        { when: 'Months 6–9', what: 'Applications, uni-assist, scholarship files, language test.' },
        { when: 'Months 9–12', what: 'Admission, blocked account, health insurance, visa appointment.' },
        { when: 'Month 12+', what: 'Arrival, enrolment, residence permit, first semester.' },
      ],
      note: 'Deadlines are fixed and unforgiving. Starting late is the most common reason a good profile fails.',
      cta: 'Plan my application',
    },
  },

  health: {
    seo: {
      title: 'Healthcare careers in Germany — nursing, care and assistants',
      description:
        'Germany needs healthcare staff. DSS prepares German for nursing, elderly care, dental assistance and pharmaceutical-technical assistance, with recognition and visa support.',
    },
    hero: {
      eyebrow: 'Healthcare',
      title: 'Germany is short of',
      accent: 'people like you.',
      body: 'Nursing, elderly care, dental and pharmacy assistance: professions with secure contracts, fair pay and a route to permanent residence.',
    },
    intro: {
      eyebrow: 'Why healthcare',
      title: 'A shortage that',
      accent: 'will not disappear.',
      body: 'Germany is short of tens of thousands of care workers, and the gap widens every year. For a trained, German-speaking professional from abroad, that means choice: choose the city, the employer, the specialisation.',
      points: [
        'Recognised qualification and a permanent contract in most cases',
        'Training salary or full salary from the first month',
        'Clear path to a settlement permit',
        'Structured recognition (Anerkennung) with language support',
      ],
    },
    jobs: {
      eyebrow: 'Professions',
      title: 'Four routes in.',
      items: [
        { title: 'Nursing (Gesundheits- und Krankenpflege)', body: 'Three-year recognised training, the broadest career ladder in German healthcare.', level: 'B2 German' },
        { title: 'Elderly care (Altenpflege)', body: 'Stable, human, in demand in every region — from city clinics to rural homes.', level: 'B1–B2' },
        { title: 'Dental assistance', body: 'Two-year training in a practice, close patient contact and regular hours.', level: 'B1' },
        { title: 'Pharmaceutical-technical assistance', body: 'Pharmacies and pharmaceutical companies, laboratory and advisory work.', level: 'B2' },
      ],
    },
    process: {
      eyebrow: 'Recognition',
      title: 'Anerkennung, explained.',
      body: 'Foreign health qualifications must be recognised by the state authority where you will work. It sounds bureaucratic; it is manageable when the file is complete the first time.',
      steps: [
        { title: 'Document check', body: 'Certificates, transcripts, work references, sworn translations.' },
        { title: 'Language proof', body: 'B2 for most health professions, with a medical-language test.' },
        { title: 'Equivalence decision', body: 'The authority compares your training with the German standard.' },
        { title: 'Adaptation or exam', body: 'Where gaps exist: a course or a knowledge test, which we prepare you for.' },
      ],
      cta: 'Talk to a health adviser',
    },
  },

  visa: {
    seo: {
      title: 'German visa & arrival support — DSS',
      description:
        'Language visa, Ausbildung visa, student visa and work visa for Germany: document preparation, interview training and arrival support from DSS in Douala.',
    },
    hero: {
      eyebrow: 'Visa & integration',
      title: 'The file is the visa.',
      accent: 'We build it properly.',
      body: 'Most refusals are not bad luck. They are missing documents, wrong formats and unprepared interviews. All three are fixable.',
    },
    types: {
      eyebrow: 'Visa types',
      title: 'Which one applies to you.',
      items: [
        {
          title: 'Language visa',
          body: 'For intensive German courses in Germany, usually three to twelve months.',
          details: ['Proof of enrolment', 'Blocked account or sponsor', 'Health insurance'],
        },
        {
          title: 'Ausbildung visa',
          body: 'For a signed vocational training contract — the strongest file of the four.',
          details: ['Training contract', 'B1 certificate', 'Financing proof'],
        },
        {
          title: 'Student visa',
          body: 'For university admission, including Studienkolleg where required.',
          details: ['Admission letter', 'Blocked account', 'Academic records'],
        },
        {
          title: 'Work visa',
          body: 'For qualified professionals with a recognised degree and a job offer.',
          details: ['Employment contract', 'Recognition notice', 'Qualification proof'],
        },
      ],
    },
    process: {
      eyebrow: 'Preparation',
      title: 'What we do before',
      accent: 'you queue at the embassy.',
      steps: [
        { title: 'File audit', body: 'We check every document against the current checklist — not last year’s.' },
        { title: 'Translations', body: 'Sworn translations and certified copies, in the format the consulate accepts.' },
        { title: 'Financial proof', body: 'Blocked account, sponsorship or pre-financing letter, correctly worded.' },
        { title: 'Interview training', body: 'Two sessions, in German, with the questions that actually get asked.' },
        { title: 'Appointment day', body: 'What to bring, in what order, and how to answer when they ask why Germany.' },
      ],
    },
    arrival: {
      eyebrow: 'After landing',
      title: 'The first month',
      accent: 'is the real test.',
      items: [
        { title: 'Anmeldung', body: 'Registering your address — the key that unlocks everything else.' },
        { title: 'Bank account', body: 'A German account, and how to release a blocked account.' },
        { title: 'Health insurance', body: 'Public insurance enrolment, with the documents that speed it up.' },
        { title: 'Housing', body: 'Short-term room, rental contract, deposit, and what a scam looks like.' },
      ],
      cta: 'Ask about arrival support',
    },
  },

  stories: {
    seo: {
      title: 'Success stories — DSS participants in Germany',
      description:
        'Nurses in Munich, engineers in Berlin, dental assistants in Hamburg: participants who learned German at DSS and built a life in Germany.',
    },
    hero: {
      eyebrow: 'Success stories',
      title: 'The proof',
      accent: 'is out there working.',
      body: 'A few of the thousands of people who started in a classroom in Deido.',
    },
    items: [
      {
        quote:
          'I came with school French and no German at all. Fourteen months later I was in Munich, in uniform, on my first shift. The course was hard and the team never pretended otherwise.',
        name: 'Mohamed K.',
        origin: 'Morocco',
        role: 'Nurse, Munich',
        year: '2021',
      },
      {
        quote:
          'My certificates were rejected twice before DSS checked them. The third application worked. I am now in my fourth semester at TU Berlin.',
        name: 'Amara S.',
        origin: 'Senegal',
        role: 'Mechanical engineering, TU Berlin',
        year: '2022',
      },
      {
        quote:
          'The interview practice was the part I did not expect. They asked the same questions the consulate asked. I answered calmly.',
        name: 'Fatima N.',
        origin: 'Tunisia',
        role: 'Dental assistant, Hamburg',
        year: '2023',
      },
      {
        quote:
          'I was 34 and thought it was too late. DSS said age is not a criterion in Germany. They were right.',
        name: 'Jean-Pierre M.',
        origin: 'Cameroon',
        role: 'Electrician, Leipzig',
        year: '2023',
      },
      {
        quote:
          'My adviser answered at 11 p.m. when my flight was cancelled. That is not in any contract. It is who they are.',
        name: 'Aissatou B.',
        origin: 'Guinea',
        role: 'Hotel management, Cologne',
        year: '2024',
      },
      {
        quote:
          'The pre-financing programme is the only reason I could start. I repaid it over eight months once I was working.',
        name: 'Ibrahim T.',
        origin: 'Chad',
        role: 'Care worker, Hanover',
        year: '2024',
      },
    ],
    cta: {
      title: 'Your story',
      accent: 'is the next one.',
      body: 'It starts with a conversation, not a payment.',
      primary: 'Book a free consultation',
      secondary: 'Read the journal',
    },
  },

  blog: {
    seo: {
      title: 'Journal — German language, visas and life in Germany',
      description:
        'Practical articles from DSS on German levels, visa changes, Ausbildung salaries and what arriving in Germany is really like.',
    },
    hero: {
      eyebrow: 'Journal',
      title: 'Notes from',
      accent: 'both sides of the trip.',
      body: 'Plain-language guides, written by the people who answer the phone.',
    },
    readTime: 'min read',
    posts: [
      {
        slug: 'b1-certificate',
        tag: 'German courses',
        date: '2026-09-18',
        title: 'B1 is not a piece of paper. It is a door.',
        excerpt:
          'Why the B1 certificate decides more of your German future than any other document, and what passing it actually requires.',
        body: [
          'B1 is the level at which German stops being a subject and becomes a tool. You can follow a conversation between two other people, write a complaint to a landlord, and understand the letter the immigration office sends you. It is also the legal minimum for most apprenticeships and for the language visa.',
          'What examiners actually test is not vocabulary size. It is whether you can hold a position for ninety seconds without collapsing into single words, whether you can understand a short announcement spoken once, and whether your writing has a beginning, a middle and a request at the end.',
          'Our B1 groups spend a third of their time on exactly that: speaking under mild pressure, with feedback in the same session. Grammar matters, but grammar alone has never moved a candidate from A2 to B1. Using the language badly, out loud, is what does.',
        ],
      },
      {
        slug: 'visa-2026',
        tag: 'Visa',
        date: '2026-08-04',
        title: 'What changed in the German visa process — and what did not',
        excerpt:
          'The Skilled Immigration Act made some routes faster and left the fundamentals exactly where they were.',
        body: [
          'Germany has made it easier for qualified professionals to enter, and the changes are real: recognition of foreign qualifications has become faster in several federal states, and the EU Blue Card threshold has moved. What has not changed is the reason most files fail.',
          'Files still fail on the ordinary things. A missing sworn translation. A blocked account opened too late. A motivation letter copied from a template that says nothing about the applicant. A certificate whose validity expired while the file was waiting.',
          'Read the current checklist of the mission where you will apply, not a version from a forum in 2022. Then read it again, with someone who has no interest in telling you what you want to hear.',
        ],
      },
      {
        slug: 'first-month',
        tag: 'Arrival',
        date: '2026-06-22',
        title: 'Your first month in Germany, in the right order',
        excerpt:
          'Anmeldung, bank, insurance, housing. Doing these four things in the wrong order costs weeks.',
        body: [
          'The registration of your address — the Anmeldung — is the first thing to do, and almost everything else waits on it. You need an appointment at the Bürgeramt, a landlord confirmation, and patience. Book the appointment the week you arrive, not the week you feel settled.',
          'With the registration certificate you can open a German bank account and release the blocked account. With a bank account and an employment or training contract, health insurance enrolment becomes administratively simple rather than mysterious.',
          'Housing is the long game. Temporary rooms, a deposit of up to three cold rents, and a rental market that often asks for documents you do not yet have. Start before you fly, expect to move once, and never send a deposit for a flat you have not seen or verified.',
        ],
      },
    ],
  },

  contact: {
    seo: {
      title: 'Contact DSS — free consultation in Douala or online',
      description:
        'Talk to DSS about German courses, Ausbildung, university or visas. Deido, Douala (SCB building), WhatsApp +237 689 337 992, replies Monday to Friday.',
    },
    hero: {
      eyebrow: 'Contact',
      title: 'Tell us where',
      accent: 'you want to end up.',
      body: 'A free, unhurried conversation. No obligation, no pressure, and an honest answer about your chances.',
    },
    form: {
      title: 'Write to us',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      phone: 'Phone / WhatsApp',
      interest: 'I am interested in',
      interests: [
        'German courses',
        'Ausbildung in Germany',
        'Studying in Germany',
        'Healthcare careers',
        'Visa & integration',
        'DSS Car',
      ],
      message: 'Message',
      messagePlaceholder: 'Where are you now, and what do you want to reach?',
      consent: 'I agree that DSS may contact me about my enquiry.',
      submit: 'Send message',
    },
    details: {
      title: 'Find us',
      emailLabel: 'Email',
      emailValue: 'Kontakt.deutschesprache@gmail.com',
      phoneLabel: 'Phone / WhatsApp',
      phoneValues: ['+237 689 337 992', '+49 177 448 0274'],
      hoursLabel: 'Opening hours',
      hoursValue: 'Monday – Friday, 8:00 – 21:00',
      addressLabel: 'Address',
      addressValue: 'Deido, opposite the COAF bakery, SCB building — Douala, Cameroon',
      whatsappCta: 'Message us on WhatsApp',
      responseNote: 'We reply within one working day.',
    },
  },

  cars: {
    seo: {
      title: 'DSS Car — premium car rental in Germany, coming soon',
      description:
        'DSS Car is preparing a premium car rental service in Germany: curated vehicles, transparent terms and the same care DSS has offered since 2014. Launching soon.',
    },
    hero: {
      eyebrow: 'DSS Car · New venture',
      title: 'Arrive the way',
      accent: 'you imagined it.',
      body: 'A premium car rental service for Germany, built by the team that has been getting people there for a decade.',
      badge: 'Coming soon',
      cta: 'Register your interest',
      secondary: 'See the vision',
      image: '/images/car-hero.jpg',
      alt: 'A dark luxury sedan on a quiet German road at dusk',
    },
    manifesto: {
      eyebrow: 'Why cars',
      title: 'You spent years',
      accent: 'getting there.',
      body: [
        'The first weeks in a new country are made of small journeys: the registration office at eight, an employer visit at two, a flat viewing across town. Public transport is excellent and still, sometimes, not enough.',
        'DSS Car will rent well-kept, genuinely premium vehicles — not the cheapest fleet on the market, not a faceless app. Collected in person, explained properly, returned without a surprise invoice.',
        'The same principle as the school: one standard, clearly stated, held to.',
      ],
    },
    pillars: {
      eyebrow: 'The standard',
      title: 'Four commitments.',
      items: [
        { title: 'Curated fleet', body: 'A small number of vehicles, each prepared and inspected before every handover.' },
        { title: 'Honest terms', body: 'Deposit, excess and fuel policy explained before you sign, in your language.' },
        { title: 'German-wide', body: 'Collection points in the cities where our participants actually land.' },
        { title: 'A person, not a bot', body: 'Someone who answers the phone and knows the car you booked.' },
      ],
    },
    fleet: {
      eyebrow: 'Fleet preview',
      title: 'What we are preparing.',
      note: 'Categories shown for planning — final vehicles are being selected.',
      items: [
        { name: 'Executive sedan', body: 'For arrivals, meetings and the first professional impression.', seats: '4 seats', transmission: 'Automatic' },
        { name: 'Touring estate', body: 'Room for two suitcases and a new life.', seats: '5 seats', transmission: 'Automatic' },
        { name: 'Compact premium', body: 'City handling, parking garages, weekend trips.', seats: '5 seats', transmission: 'Automatic' },
        { name: 'Electric', body: 'Quiet, fast, and cheaper to run on German roads.', seats: '5 seats', transmission: 'Automatic' },
      ],
    },
    timeline: {
      eyebrow: 'Roadmap',
      title: 'Where we are.',
      items: [
        { when: 'Now', what: 'Vehicle selection, insurance partnerships and terms.' },
        { when: 'Next', what: 'Pilot fleet in one German city, invitation only.' },
        { when: 'Then', what: 'Open booking, second city, long-term rental for participants.' },
      ],
    },
    interest: {
      title: 'Be first at the wheel.',
      body: 'Leave your email and we will write once, when booking opens — nothing else.',
      placeholder: 'you@example.com',
      cta: 'Notify me',
      success: 'You are on the list. We will write once, and only once.',
      privacy: 'One email at launch. No newsletter, no sharing.',
    },
  },

  legal: {
    imprint: {
      title: 'Impressum',
      seoTitle: 'Impressum — DSS Deutsche SprachSchule',
      seoDescription: 'Legal notice and provider information for dss-institut.com.',
      body: [
        'DSS Deutsche SprachSchule\nDeido, opposite the COAF bakery, SCB building\nDouala, Cameroon',
        'Contact: Kontakt.deutschesprache@gmail.com · +237 689 337 992',
        'Responsible for content: DSS Deutsche SprachSchule, Douala. This site is a redesign concept and the legal entity details, registration number and VAT information must be confirmed by DSS before publication.',
      ],
    },
    privacy: {
      title: 'Datenschutz',
      seoTitle: 'Datenschutz — DSS Deutsche SprachSchule',
      seoDescription: 'How DSS handles personal data on this website.',
      body: [
        'This website collects only what you send us. The contact form transmits the fields you fill in to our team so that we can answer your enquiry.',
        'No advertising cookies are set and no third-party analytics run on this site. Your language choice is stored in a first-party cookie so that the site opens in the language you chose.',
        'The assistant answers questions from content published on this site only. Messages you type are not stored after the reply is generated.',
        'To have your data deleted, write to Kontakt.deutschesprache@gmail.com and we will remove it.',
      ],
    },
    terms: {
      title: 'AGB',
      seoTitle: 'AGB — DSS Deutsche SprachSchule',
      seoDescription: 'Terms and conditions for DSS courses and advisory services.',
      body: [
        'Course registration becomes binding when the fee has been confirmed in writing and the first instalment is paid. Places are allocated in order of payment.',
        'Fees for courses, placement and visa advisory are quoted separately and confirmed in writing before any work begins. No advisory service is included silently in a course fee.',
        'Cancellation before the first session is refunded minus an administrative fee. After the first session, fees are non-refundable but the place may be transferred once to another intake.',
        'DSS provides preparation and accompaniment. Decisions on visas, admissions and employment rest with the authorities and employers, and cannot be guaranteed.',
      ],
    },
  },

  notFound: {
    title: 'This page went to Germany without us.',
    body: 'The address no longer exists, or never did. The way back is short.',
    cta: 'Back to home',
    secondary: 'See our programmes',
  },

  error: {
    title: 'Something interrupted us.',
    body: 'An unexpected error stopped this page from loading. Nothing you did caused it.',
    cta: 'Try again',
    secondary: 'Back to home',
  },
}

export type Dictionary = typeof en
