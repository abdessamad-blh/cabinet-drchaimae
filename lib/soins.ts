/**
 * Treatment content. One entry = one page at /soins/[slug].
 *
 * Source: client brief (category + treatment intros) and the DEKA SmartXide Punto brochure.
 * The "enBref", "deroulement", "conseils", "contreIndications" and "faq" fields are written from
 * standard medical practice and MUST be validated by the doctor before launch (see CONTENT_REVIEW.md).
 */

export type CategorieSlug = 'lasers' | 'lifting' | 'injections' | 'peau' | 'nutrition';
export type TechSlug = 'duetto-mt' | 'smartxide-punto' | 'hifu' | 'plexr';

export type Categorie = {
  slug: CategorieSlug;
  nom: string;
  court: string;
  intro: string;
  icon: 'laser' | 'lifting' | 'syringe' | 'drop' | 'leaf';
};

export type Soin = {
  slug: string;
  categorie: CategorieSlug;
  nom: string;
  sousTitre?: string;
  accroche: string;
  resume: string;
  intro: string[];
  enBref: { label: string; valeur: string }[];
  indications: string[];
  /** Optional extra block (packs, peeling types, CoolPeel formula, …). */
  extra?: { titre: string; intro?: string; items: { titre: string; texte?: string }[] };
  deroulement: string[];
  conseils: { avant: string[]; apres: string[] };
  contreIndications: string[];
  faq: { q: string; r: string }[];
  technologie?: TechSlug;
  associes: string[];
};

export const categories: Categorie[] = [
  {
    slug: 'lasers',
    nom: 'Lasers médicaux',
    court: 'Lasers',
    intro:
      'Le cabinet est équipé de plateformes laser médicales de dernière génération, permettant des traitements ciblés, sécurisés et adaptés à chaque phototype de peau.',
    icon: 'laser',
  },
  {
    slug: 'lifting',
    nom: 'Lifting sans chirurgie',
    court: 'Lifting',
    intro:
      'Des dispositifs médicaux non invasifs conçus pour retendre les tissus et corriger le relâchement cutané sans recourir à la chirurgie.',
    icon: 'lifting',
  },
  {
    slug: 'injections',
    nom: 'Injections esthétiques',
    court: 'Injections',
    intro:
      "Réalisées exclusivement par le médecin après une analyse personnalisée du visage, les injections visent un résultat harmonieux, reposé et naturel, dans le respect des expressions.",
    icon: 'syringe',
  },
  {
    slug: 'peau',
    nom: 'Qualité de peau & médecine régénérative',
    court: 'Qualité de peau',
    intro:
      'Des soins médicaux destinés à stimuler les capacités naturelles de réparation de la peau et du cuir chevelu, pour raviver l’éclat et corriger les imperfections.',
    icon: 'drop',
  },
  {
    slug: 'nutrition',
    nom: 'Nutrition',
    court: 'Nutrition',
    intro:
      'Une approche globale de la beauté et du bien-être : un accompagnement nutritionnel médical, en complément des soins esthétiques.',
    icon: 'leaf',
  },
];

export const soins: Soin[] = [
  // ───────────────────────────── LASERS ─────────────────────────────
  {
    slug: 'epilation-laser',
    categorie: 'lasers',
    nom: 'Épilation laser',
    sousTitre: 'Duetto MT · Alexandrite & Nd:YAG',
    accroche: 'Une épilation médicale durable, efficace et sûre sur tous les types de peau.',
    resume: 'Technologie mixte Alexandrite + Nd:YAG pour tous les phototypes.',
    intro: [
      'Grâce à sa technologie mixte combinant simultanément les longueurs d’onde Alexandrite (755 nm) et Nd:YAG (1064 nm), le laser Duetto MT de Quanta System offre une épilation médicale durable, efficace et sûre sur tous les types de peau, des plus claires aux plus mates et foncées.',
      'Cette synergie optimise les résultats tout en améliorant le confort de la séance et en réduisant les risques cutanés.',
    ],
    enBref: [
      { label: 'Durée', valeur: '15 min à 1 h selon la zone' },
      { label: 'Séances', valeur: '6 à 8 en moyenne' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Progressifs et durables' },
    ],
    indications: [
      'Visage : lèvre supérieure, menton, joues',
      'Aisselles et maillot',
      'Jambes (demi ou complètes) et bras',
      'Dos, torse et épaules',
      'Poils incarnés et folliculite',
      'Tous phototypes, y compris peaux mates et foncées',
    ],
    extra: {
      titre: 'Nos packs épilation',
      intro: 'Des combinaisons de zones adaptées à vos besoins. Tarifs sur demande.',
      items: [
        { titre: 'Maillot + aisselles' },
        { titre: 'Maillot + jambes complètes' },
        { titre: 'Maillot + jambes complètes + bras complets' },
        { titre: 'Maillot + demi-jambes + avant-bras' },
        { titre: 'Jambes complètes + bras complets' },
        { titre: 'Jambes complètes + avant-bras' },
        { titre: 'Bras complets + demi-jambes' },
        { titre: 'Jambes complètes + aisselles' },
        { titre: 'Demi-jambes + aisselles' },
      ],
    },
    deroulement: [
      'Consultation : analyse du phototype, de la pilosité et des antécédents.',
      'Rasage de la zone et réglage des paramètres du laser selon votre peau.',
      'Traitement avec refroidissement cutané intégré pour plus de confort.',
      'Application d’un soin apaisant et conseils de protection solaire.',
    ],
    conseils: {
      avant: [
        'Raser la zone la veille ou le jour même ; ne pas épiler à la cire ou à la pince 4 semaines avant.',
        'Éviter l’exposition au soleil et l’autobronzant les semaines précédentes.',
        'Signaler tout traitement en cours, notamment photosensibilisant.',
      ],
      apres: [
        'Une légère rougeur peut apparaître et disparaît en quelques heures.',
        'Protection solaire SPF 50 sur les zones exposées.',
        'Éviter hammam, sauna et sport intense pendant 24 à 48 h.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Peau bronzée ou exposition solaire récente',
      'Prise de médicaments photosensibilisants',
      'Lésion cutanée ou infection sur la zone à traiter',
    ],
    faq: [
      {
        q: 'Le laser convient-il aux peaux mates et foncées ?',
        r: 'Oui. Le Nd:YAG (1064 nm) est particulièrement adapté aux peaux mates et foncées. Le Duetto MT permet de doser chaque longueur d’onde selon votre phototype.',
      },
      {
        q: 'Est-ce douloureux ?',
        r: 'La sensation est souvent décrite comme un léger picotement chaud. Le refroidissement intégré au laser améliore nettement le confort.',
      },
      {
        q: 'Pourquoi plusieurs séances ?',
        r: 'Le laser n’agit que sur les poils en phase de croissance. Plusieurs séances espacées sont nécessaires pour traiter l’ensemble des cycles pilaires.',
      },
    ],
    technologie: 'duetto-mt',
    associes: ['peelings', 'laser-co2-fractionne', 'coolpeel'],
  },
  {
    slug: 'laser-co2-fractionne',
    categorie: 'lasers',
    nom: 'Laser CO2 fractionné',
    sousTitre: 'DEKA SmartXide Punto',
    accroche: 'La référence du resurfaçage cutané : cicatrices, vergetures, rides et fermeté.',
    resume: 'Resurfaçage profond pour cicatrices, vergetures et rides marquées.',
    intro: [
      'Référence en matière de resurfaçage cutané, le laser CO2 fractionné stimule un renouvellement profond du derme en créant des micro-zones thermiques contrôlées.',
      'Le cabinet utilise le SmartXide Punto de DEKA, doté de la technologie exclusive PSD (Pulse Shape Design) et de la fonction SmartStack, qui permettent d’adapter précisément l’impulsion à chaque type de peau et à chaque zone pour un équilibre optimal entre résultats et récupération.',
    ],
    enBref: [
      { label: 'Durée', valeur: '30 à 60 min' },
      { label: 'Séances', valeur: '1 à 3 selon l’indication' },
      { label: 'Récupération', valeur: 'Quelques jours de rougeurs' },
      { label: 'Résultats', valeur: 'Progressifs sur 3 à 6 mois' },
    ],
    indications: [
      'Cicatrices d’acné',
      'Vergetures',
      'Rides marquées et ridules',
      'Pores dilatés',
      'Relâchement et perte de fermeté',
      'Kératoses séborrhéiques et certaines lésions bénignes',
    ],
    extra: {
      titre: 'Ce qui fait la différence',
      items: [
        { titre: 'Technologie PSD', texte: 'Trois formes d’impulsion (SmartPulse, DEKAPulse, HighPulse) pour adapter durée, énergie et puissance à chaque besoin.' },
        { titre: 'SmartStack', texte: 'De 1 à 5 impulsions successives sur le même point pour maximiser l’efficacité tout en limitant les effets secondaires.' },
        { titre: 'Scanner SCAR 3', texte: 'Un spot plus petit pour agir en profondeur sur les cicatrices avec une énergie réduite, limitant le risque de troubles pigmentaires.' },
      ],
    },
    deroulement: [
      'Consultation et choix des paramètres selon votre peau et l’indication.',
      'Application d’une crème anesthésiante 30 à 45 minutes avant la séance.',
      'Traitement au laser, zone par zone, à l’aide du scanner.',
      'Application d’un soin cicatrisant et remise des consignes post-traitement.',
    ],
    conseils: {
      avant: [
        'Éviter toute exposition solaire 4 semaines avant.',
        'Arrêter les rétinoïdes et produits exfoliants quelques jours avant, selon avis médical.',
        'Signaler tout antécédent d’herpès : un traitement préventif peut être prescrit.',
      ],
      apres: [
        'Rougeurs et petites croûtelles pendant quelques jours : c’est normal.',
        'Hydrater et appliquer le soin cicatrisant prescrit ; ne pas gratter.',
        'Protection solaire stricte SPF 50 pendant plusieurs semaines.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Peau bronzée ou exposition solaire récente',
      'Infection ou herpès actif sur la zone',
      'Traitement par isotrétinoïne en cours ou récent',
      'Tendance aux cicatrices chéloïdes',
    ],
    faq: [
      {
        q: 'Combien de temps dure la récupération ?',
        r: 'Elle dépend de l’intensité choisie. Comptez en général quelques jours de rougeurs et de légères croûtelles. Le médecin adapte les réglages à votre agenda.',
      },
      {
        q: 'Le laser CO2 convient-il aux peaux mates ?',
        r: 'Oui, avec des paramètres adaptés. La précision du SmartXide Punto permet de traiter des phototypes plus foncés en limitant les risques de pigmentation.',
      },
      {
        q: 'Quelle différence avec le CoolPeel ?',
        r: 'Le CO2 fractionné agit en profondeur sur les cicatrices, vergetures et rides marquées. Le CoolPeel cible la couche superficielle pour l’éclat et la texture, avec une récupération minimale.',
      },
    ],
    technologie: 'smartxide-punto',
    associes: ['coolpeel', 'microneedling', 'prp'],
  },
  {
    slug: 'coolpeel',
    categorie: 'lasers',
    nom: 'CoolPeel',
    sousTitre: 'Laser CO2 à récupération minimale',
    accroche: 'Les bienfaits du laser CO2, avec une approche plus douce et une récupération minimale.',
    resume: 'Éclat, texture et teint unifié, sans longue récupération.',
    intro: [
      'Le CoolPeel® est une nouvelle façon de bénéficier des avantages d’un resurfaçage CO2 classique, avec une approche plus sûre et plus confortable. Grâce aux fonctionnalités uniques du SmartXide Punto, il cible uniquement la couche superficielle de la peau.',
      'Son impulsion exclusive HighPulse, courte et à haute puissance crête, associée à un mode d’émission aléatoire, offre une stimulation cutanée uniforme et des résultats plus naturels, avec presque aucune période de récupération.',
    ],
    enBref: [
      { label: 'Durée', valeur: '20 à 30 min' },
      { label: 'Séances', valeur: '3 à 5 recommandées' },
      { label: 'Récupération', valeur: '1 à 2 jours de rougeurs légères' },
      { label: 'Résultats', valeur: 'Éclat visible rapidement' },
    ],
    indications: [
      'Teint terne et irrégulier',
      'Ridules et premiers signes de l’âge',
      'Taches pigmentaires légères',
      'Grain de peau et pores dilatés',
      'Marques superficielles d’acné',
    ],
    extra: {
      titre: 'La formule CoolPeel',
      items: [
        { titre: 'HighPulse', texte: 'Une impulsion très courte à haute puissance crête qui agit en surface sans chauffer en profondeur.' },
        { titre: 'Randomized MicroSpot', texte: 'Un mode d’émission pseudo-aléatoire pour une stimulation homogène et un résultat naturel.' },
        { titre: 'Récupération minimale', texte: 'Un retour rapide à vos activités quotidiennes.' },
      ],
    },
    deroulement: [
      'Consultation et préparation de la peau.',
      'Application éventuelle d’une crème anesthésiante.',
      'Passage du laser sur l’ensemble du visage, en 20 à 30 minutes.',
      'Soin apaisant et protection solaire.',
    ],
    conseils: {
      avant: [
        'Éviter l’exposition solaire les semaines précédentes.',
        'Suspendre les exfoliants et rétinoïdes quelques jours avant, selon avis médical.',
      ],
      apres: [
        'Légère rougeur et sensation de coup de soleil pendant 1 à 2 jours.',
        'Hydratation intense et maquillage possible dès le lendemain, selon avis médical.',
        'Protection solaire SPF 50 quotidienne.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Peau bronzée ou exposition solaire récente',
      'Herpès ou infection active sur la zone',
      'Traitement par isotrétinoïne en cours ou récent',
    ],
    faq: [
      {
        q: 'Pourrai-je travailler après un CoolPeel ?',
        r: 'Dans la grande majorité des cas, oui : la récupération se limite à une légère rougeur pendant 1 à 2 jours.',
      },
      {
        q: 'Combien de séances faut-il ?',
        r: 'Une cure de 3 à 5 séances espacées de quelques semaines est généralement conseillée pour un résultat optimal.',
      },
    ],
    technologie: 'smartxide-punto',
    associes: ['laser-co2-fractionne', 'skinboosters', 'peelings'],
  },

  // ───────────────────────────── LIFTING ─────────────────────────────
  {
    slug: 'hifu',
    categorie: 'lifting',
    nom: 'HIFU',
    sousTitre: 'Ultrasons focalisés de haute intensité',
    accroche: 'Un lifting médical non chirurgical, sans éviction sociale.',
    resume: 'Redessine l’ovale, raffermit le cou et le double menton.',
    intro: [
      'Le HIFU agit comme un lifting médical non chirurgical. Les ultrasons focalisés ciblent les couches profondes de la peau pour déclencher une néocollagénèse progressive.',
      'Il permet de redessiner l’ovale du visage, raffermir le cou, atténuer le double menton et tonifier le relâchement cutané, sans éviction sociale.',
    ],
    enBref: [
      { label: 'Durée', valeur: '30 à 90 min' },
      { label: 'Séances', valeur: '1, renouvelable' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Progressifs sur 2 à 3 mois' },
    ],
    indications: [
      'Relâchement de l’ovale du visage',
      'Double menton',
      'Relâchement du cou',
      'Affaissement des sourcils et des joues',
      'Perte de fermeté globale',
    ],
    deroulement: [
      'Consultation et repérage des zones à traiter.',
      'Application d’un gel de contact.',
      'Passage de la sonde, ligne par ligne, sur chaque zone.',
      'Reprise immédiate de vos activités.',
    ],
    conseils: {
      avant: ['Venir avec une peau propre, sans maquillage.', 'Signaler tout implant ou traitement en cours.'],
      apres: [
        'Une légère rougeur ou sensibilité peut persister quelques heures.',
        'Hydratation et protection solaire habituelles.',
        'Les résultats s’installent progressivement au fil des semaines.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Infection ou plaie sur la zone',
      'Implants métalliques ou dispositifs électroniques dans la zone',
      'Injections récentes sur la zone, selon avis médical',
    ],
    faq: [
      {
        q: 'Quand voit-on les résultats ?',
        r: 'Un premier effet tenseur peut être perçu rapidement, mais le résultat se construit progressivement sur 2 à 3 mois, le temps que le collagène se renouvelle.',
      },
      {
        q: 'Le HIFU remplace-t-il un lifting chirurgical ?',
        r: 'Non. Il convient aux relâchements légers à modérés. Le médecin évalue en consultation si le HIFU est adapté à votre cas.',
      },
    ],
    technologie: 'hifu',
    associes: ['acide-hyaluronique', 'toxine-botulique', 'polynucleotides'],
  },
  {
    slug: 'plexr',
    categorie: 'lifting',
    nom: 'Plexr',
    sousTitre: 'Technologie plasma',
    accroche: 'Une « chirurgie douce » sans incision ni cicatrice, idéale pour les paupières.',
    resume: 'Blépharoplastie médicale, ridules et petites lésions.',
    intro: [
      'Le Plexr utilise l’énergie plasma pour réaliser une rétraction cutanée ciblée et précise, une « chirurgie douce » sans incision ni cicatrice.',
      'Son indication phare est la blépharoplastie médicale (traitement des paupières tombantes sans chirurgie), mais il traite aussi les ridules péri-buccales, les pattes d’oie et certaines petites lésions cutanées bénignes.',
    ],
    enBref: [
      { label: 'Durée', valeur: '20 à 45 min' },
      { label: 'Séances', valeur: '1 à 3 selon la zone' },
      { label: 'Récupération', valeur: 'Petites croûtes 5 à 7 jours' },
      { label: 'Résultats', valeur: 'Visibles après cicatrisation' },
    ],
    indications: [
      'Paupières supérieures tombantes',
      'Poches sous les yeux légères',
      'Ridules péri-buccales (code-barres)',
      'Pattes d’oie',
      'Petites lésions cutanées bénignes',
    ],
    deroulement: [
      'Consultation et évaluation de l’excès cutané.',
      'Application d’une crème anesthésiante.',
      'Traitement par micro-points de plasma sur la zone.',
      'Remise des consignes de soin des micro-croûtes.',
    ],
    conseils: {
      avant: ['Éviter l’exposition solaire les semaines précédentes.', 'Ne pas porter de maquillage le jour de la séance.'],
      apres: [
        'Un léger gonflement et de petites croûtes apparaissent : ne pas les arracher.',
        'Nettoyer doucement et appliquer le soin prescrit.',
        'Protection solaire stricte jusqu’à cicatrisation complète.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Peau bronzée',
      'Infection ou herpès actif sur la zone',
      'Tendance aux cicatrices chéloïdes',
    ],
    faq: [
      {
        q: 'Le Plexr laisse-t-il des cicatrices ?',
        r: 'Non, il n’y a pas d’incision. Les petites croûtes tombent naturellement en environ une semaine.',
      },
      {
        q: 'Peut-il remplacer une blépharoplastie chirurgicale ?',
        r: 'Pour un excès cutané léger à modéré, le Plexr est une alternative intéressante. Le médecin vous oriente en consultation.',
      },
    ],
    technologie: 'plexr',
    associes: ['toxine-botulique', 'hifu', 'laser-co2-fractionne'],
  },

  // ───────────────────────────── INJECTIONS ─────────────────────────────
  {
    slug: 'toxine-botulique',
    categorie: 'injections',
    nom: 'Toxine botulique',
    sousTitre: 'Botox',
    accroche: 'Lisser les rides d’expression et ouvrir le regard, sans figer les traits.',
    resume: 'Front, ride du lion, pattes d’oie : un regard reposé.',
    intro: [
      'En relâchant de manière ciblée certains muscles responsables des rides d’expression, la toxine botulique lisse le haut du visage pour ouvrir le regard et donner un aspect reposé sans figer les traits.',
    ],
    enBref: [
      { label: 'Durée', valeur: '15 à 20 min' },
      { label: 'Séances', valeur: '1, contrôle à 15 jours' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Dès 3 à 10 jours, 4 à 6 mois' },
    ],
    indications: [
      'Rides du front',
      'Ride du lion (entre les sourcils)',
      'Pattes d’oie',
      'Prévention des rides d’expression',
    ],
    deroulement: [
      'Analyse des expressions et des zones à traiter.',
      'Désinfection de la peau.',
      'Micro-injections précises à l’aide d’une aiguille très fine.',
      'Rendez-vous de contrôle environ 15 jours après.',
    ],
    conseils: {
      avant: ['Éviter aspirine et anti-inflammatoires quelques jours avant, selon avis médical.', 'Venir sans maquillage.'],
      apres: [
        'Ne pas masser la zone et rester en position verticale pendant 4 heures.',
        'Éviter sport, hammam et sauna le jour même.',
        'Ne pas se maquiller dans les heures qui suivent.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Maladies neuromusculaires',
      'Infection sur la zone',
      'Allergie connue à l’un des composants',
    ],
    faq: [
      {
        q: 'Vais-je avoir un visage figé ?',
        r: 'Non. Le dosage est ajusté pour atténuer les rides tout en conservant vos expressions naturelles.',
      },
      {
        q: 'Combien de temps dure l’effet ?',
        r: 'En général 4 à 6 mois. Avec des séances régulières, l’effet tend à durer plus longtemps.',
      },
    ],
    associes: ['skinboosters', 'acide-hyaluronique', 'hifu'],
  },
  {
    slug: 'acide-hyaluronique',
    categorie: 'injections',
    nom: 'Acide hyaluronique',
    sousTitre: 'Fillers',
    accroche: 'Restaurer les volumes et redessiner subtilement les contours du visage.',
    resume: 'Sillons, lèvres, pommettes et ovale du visage.',
    intro: [
      'Naturellement présent dans l’organisme, l’acide hyaluronique permet de restaurer les volumes perdus avec le temps, combler les sillons marqués (sillons nasogéniens, plis d’amertume), restructurer l’ovale du visage ou redessiner subtilement les lèvres.',
    ],
    enBref: [
      { label: 'Durée', valeur: '30 à 45 min' },
      { label: 'Séances', valeur: '1, retouche si besoin' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Immédiats, 6 à 18 mois' },
    ],
    indications: [
      'Sillons nasogéniens',
      'Plis d’amertume',
      'Lèvres (volume, contour, hydratation)',
      'Pommettes et perte de volume',
      'Ovale du visage et menton',
      'Cernes creux',
    ],
    deroulement: [
      'Analyse du visage et définition d’un plan de traitement harmonieux.',
      'Désinfection et anesthésie locale si nécessaire.',
      'Injection à l’aiguille ou à la canule.',
      'Modelage doux et vérification du résultat.',
    ],
    conseils: {
      avant: ['Éviter aspirine et anti-inflammatoires quelques jours avant, selon avis médical.', 'Prévoir la séance à distance d’un événement important.'],
      apres: [
        'Un léger gonflement ou de petits bleus peuvent apparaître quelques jours.',
        'Éviter maquillage, sport, hammam et sauna pendant 24 h.',
        'Ne pas masser la zone sauf indication du médecin.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Infection ou herpès actif sur la zone',
      'Maladies auto-immunes non stabilisées',
      'Allergie connue au produit',
    ],
    faq: [
      {
        q: 'Le résultat est-il naturel ?',
        r: 'C’est l’objectif de chaque injection : des quantités mesurées, placées avec précision pour respecter l’harmonie de votre visage.',
      },
      {
        q: 'L’acide hyaluronique est-il réversible ?',
        r: 'Oui, il peut être dissous si nécessaire à l’aide d’une enzyme spécifique.',
      },
    ],
    associes: ['toxine-botulique', 'skinboosters', 'hifu'],
  },
  {
    slug: 'skinboosters',
    categorie: 'injections',
    nom: 'Skinboosters',
    accroche: 'Un réservoir d’hydratation profonde pour une peau plus souple et lumineuse.',
    resume: 'Hydratation, éclat et souplesse sans modifier les traits.',
    intro: [
      'Ces micro-injections d’acide hyaluronique fluide agissent comme un réservoir d’hydratation profonde au cœur du derme.',
      'Sans modifier les volumes ni les traits, ils améliorent la souplesse, la texture et l’éclat de la peau du visage, du cou, du décolleté et des mains.',
    ],
    enBref: [
      { label: 'Durée', valeur: '30 min' },
      { label: 'Séances', valeur: '2 à 3, puis entretien' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Éclat progressif' },
    ],
    indications: ['Peau déshydratée et terne', 'Ridules', 'Perte de souplesse', 'Cou, décolleté et mains'],
    deroulement: [
      'Analyse de la qualité de peau.',
      'Application d’une crème anesthésiante.',
      'Micro-injections réparties sur la zone.',
      'Soin apaisant.',
    ],
    conseils: {
      avant: ['Éviter aspirine et anti-inflammatoires quelques jours avant, selon avis médical.'],
      apres: [
        'De petites papules disparaissent en quelques heures.',
        'Éviter maquillage, sport et hammam pendant 24 h.',
      ],
    },
    contreIndications: ['Grossesse et allaitement', 'Infection ou herpès actif sur la zone', 'Allergie connue au produit'],
    faq: [
      {
        q: 'Quelle différence avec les fillers ?',
        r: 'Les skinboosters n’apportent pas de volume : ils hydratent la peau en profondeur pour améliorer sa qualité.',
      },
      {
        q: 'Peut-on les associer au Botox ?',
        r: 'Oui, c’est une association fréquente : le Botox lisse les rides d’expression, les skinboosters hydratent et illuminent.',
      },
    ],
    associes: ['polynucleotides', 'toxine-botulique', 'coolpeel'],
  },
  {
    slug: 'polynucleotides',
    categorie: 'injections',
    nom: 'Polynucléotides',
    accroche: 'Une biorevitalisation qui soutient la régénération naturelle de la peau.',
    resume: 'Régénération, densité et éclat de la peau.',
    intro: [
      'Les polynucléotides sont des fragments d’ADN hautement purifiés qui stimulent les fibroblastes, les cellules responsables de la production de collagène et d’élastine.',
      'Injectés en micro-doses, ils améliorent la densité, l’élasticité et l’hydratation de la peau et favorisent la réparation des tissus fragilisés.',
    ],
    enBref: [
      { label: 'Durée', valeur: '30 min' },
      { label: 'Séances', valeur: '3, puis entretien' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Progressifs' },
    ],
    indications: [
      'Peau fine, fatiguée ou dévitalisée',
      'Contour de l’œil et cernes',
      'Ridules et perte d’élasticité',
      'Cou et décolleté',
      'Préparation ou complément d’un traitement laser',
    ],
    deroulement: [
      'Analyse de la peau et choix des zones.',
      'Application d’une crème anesthésiante.',
      'Micro-injections superficielles.',
      'Soin apaisant.',
    ],
    conseils: {
      avant: ['Éviter aspirine et anti-inflammatoires quelques jours avant, selon avis médical.'],
      apres: ['Petites papules et rougeurs disparaissant en quelques heures.', 'Éviter maquillage, sport et hammam pendant 24 h.'],
    },
    contreIndications: ['Grossesse et allaitement', 'Infection active sur la zone', 'Allergie connue au produit'],
    faq: [
      {
        q: 'Les polynucléotides modifient-ils les traits ?',
        r: 'Non, ils agissent sur la qualité de la peau, sans apport de volume.',
      },
    ],
    associes: ['skinboosters', 'prp', 'microneedling'],
  },

  // ───────────────────────────── QUALITÉ DE PEAU ─────────────────────────────
  {
    slug: 'peelings',
    categorie: 'peau',
    nom: 'Peelings médicaux',
    sousTitre: 'AHA & TCA',
    accroche: 'Unifier le teint, affiner le grain de peau et corriger les taches.',
    resume: 'Du coup d’éclat immédiat à la correction des taches.',
    intro: [
      'Le peeling médical exfolie la peau de manière contrôlée pour stimuler son renouvellement. Deux niveaux sont proposés selon vos besoins.',
    ],
    enBref: [
      { label: 'Durée', valeur: '20 à 30 min' },
      { label: 'Séances', valeur: 'Cure selon le peeling' },
      { label: 'Reprise', valeur: 'Immédiate (AHA) à 1 semaine (TCA)' },
      { label: 'Résultats', valeur: 'Éclat immédiat à progressif' },
    ],
    indications: [
      'Teint terne et irrégulier',
      'Peaux grasses et pores dilatés',
      'Taches pigmentaires, mélasma, taches solaires',
      'Cicatrices superficielles d’acné',
      'Signes du photovieillissement',
    ],
    extra: {
      titre: 'Deux peelings, deux profondeurs',
      items: [
        {
          titre: 'Peeling aux acides de fruits (AHA)',
          texte: 'Peeling superficiel doux qui exfolie les cellules mortes pour unifier le teint, affiner le grain de peau, réguler les peaux grasses et redonner un coup d’éclat immédiat, sans éviction sociale.',
        },
        {
          titre: 'Peeling au TCA (acide trichloroacétique)',
          texte: 'Peeling moyen à action plus profonde, indiqué pour corriger les taches pigmentaires (mélasma, taches solaires), les cicatrices superficielles d’acné et les signes du photovieillissement.',
        },
      ],
    },
    deroulement: [
      'Diagnostic de peau et choix du peeling.',
      'Nettoyage et dégraissage de la peau.',
      'Application de la solution pendant un temps contrôlé.',
      'Neutralisation, soin apaisant et protection solaire.',
    ],
    conseils: {
      avant: [
        'Préparer la peau selon les conseils du médecin (parfois 2 à 4 semaines de soins).',
        'Éviter exposition solaire, gommages et épilation de la zone avant la séance.',
      ],
      apres: [
        'AHA : légère rougeur passagère. TCA : desquamation pendant environ une semaine.',
        'Ne pas arracher les peaux ; hydrater abondamment.',
        'Protection solaire SPF 50 indispensable.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Herpès actif ou lésion sur la zone',
      'Traitement par isotrétinoïne en cours ou récent',
      'Peau bronzée',
    ],
    faq: [
      {
        q: 'Quel peeling choisir ?',
        r: 'L’AHA convient à un coup d’éclat sans éviction. Le TCA cible les taches et marques plus installées. Le médecin vous conseille après diagnostic.',
      },
      {
        q: 'Peut-on faire un peeling en été ?',
        r: 'Les peelings superficiels restent possibles avec une protection solaire rigoureuse. Les peelings moyens sont plutôt réalisés hors période de forte exposition.',
      },
    ],
    associes: ['microneedling', 'coolpeel', 'skinboosters'],
  },
  {
    slug: 'microneedling',
    categorie: 'peau',
    nom: 'Microneedling médical',
    accroche: 'Relancer naturellement le collagène pour une peau plus lisse et plus dense.',
    resume: 'Pores, teint terne, ridules et cicatrices.',
    intro: [
      'Technique de stimulation mécanique utilisant des micro-aiguilles stériles pour créer de minuscules canaux dans la peau.',
      'Ce processus relance naturellement la production de collagène et d’élastine tout en facilitant la pénétration d’actifs revitalisants.',
    ],
    enBref: [
      { label: 'Durée', valeur: '45 à 60 min' },
      { label: 'Séances', valeur: '3 à 6' },
      { label: 'Récupération', valeur: 'Rougeurs 24 à 48 h' },
      { label: 'Résultats', valeur: 'Progressifs' },
    ],
    indications: ['Pores dilatés', 'Teint terne', 'Ridules', 'Cicatrices d’acné', 'Vergetures récentes'],
    deroulement: [
      'Nettoyage et application d’une crème anesthésiante.',
      'Passage du dispositif à micro-aiguilles stériles.',
      'Application de sérums actifs adaptés.',
      'Masque apaisant et protection solaire.',
    ],
    conseils: {
      avant: ['Éviter exposition solaire et produits irritants quelques jours avant.'],
      apres: [
        'Rougeur type coup de soleil pendant 24 à 48 h.',
        'Pas de maquillage pendant 24 h, hydratation et SPF 50.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Acné inflammatoire active ou infection sur la zone',
      'Troubles de la coagulation',
      'Tendance aux cicatrices chéloïdes',
    ],
    faq: [
      {
        q: 'Peut-on l’associer au PRP ?',
        r: 'Oui, l’association microneedling + PRP est fréquente pour potentialiser la régénération de la peau.',
      },
    ],
    associes: ['prp', 'peelings', 'laser-co2-fractionne'],
  },
  {
    slug: 'prp',
    categorie: 'peau',
    nom: 'PRP',
    sousTitre: 'Plasma riche en plaquettes',
    accroche: 'Un soin 100 % autologue pour régénérer la peau et le cuir chevelu.',
    resume: 'Éclat du visage, cernes et chute de cheveux.',
    intro: [
      'Soin 100 % autologue utilisant les facteurs de croissance issus de votre propre sang après centrifugation.',
      'En esthétique, le PRP s’utilise pour la régénération du visage (éclat, qualité de peau, cernes) ainsi que pour les traitements capillaires afin de freiner la chute de cheveux et stimuler la repousse.',
    ],
    enBref: [
      { label: 'Durée', valeur: '45 min (prélèvement inclus)' },
      { label: 'Séances', valeur: '3, puis entretien' },
      { label: 'Reprise', valeur: 'Immédiate' },
      { label: 'Résultats', valeur: 'Progressifs' },
    ],
    indications: [
      'Teint terne et peau fatiguée',
      'Cernes',
      'Qualité de peau du visage, cou et décolleté',
      'Chute de cheveux et cheveux clairsemés',
    ],
    deroulement: [
      'Prise de sang simple.',
      'Centrifugation pour isoler le plasma riche en plaquettes.',
      'Injection du plasma sur le visage ou le cuir chevelu.',
      'Soin apaisant.',
    ],
    conseils: {
      avant: [
        'Bien s’hydrater et prendre un repas léger avant la séance.',
        'Éviter aspirine et anti-inflammatoires quelques jours avant, selon avis médical.',
      ],
      apres: [
        'Petites rougeurs ou papules passagères.',
        'Cuir chevelu : ne pas laver les cheveux le jour même.',
      ],
    },
    contreIndications: [
      'Grossesse et allaitement',
      'Troubles de la coagulation ou anticoagulants',
      'Infection active',
      'Certaines maladies du sang',
    ],
    faq: [
      {
        q: 'Y a-t-il un risque d’allergie ?',
        r: 'Le PRP étant issu de votre propre sang, le risque allergique est quasi inexistant.',
      },
      {
        q: 'Le PRP est-il efficace contre la chute de cheveux ?',
        r: 'Il aide à freiner la chute et à stimuler la repousse chez de nombreux patients. Le médecin évalue d’abord la cause de la chute.',
      },
    ],
    associes: ['microneedling', 'polynucleotides', 'skinboosters'],
  },

  // ───────────────────────────── NUTRITION ─────────────────────────────
  {
    slug: 'nutrition',
    categorie: 'nutrition',
    nom: 'Consultation nutrition',
    accroche: 'La beauté de la peau commence aussi dans l’assiette.',
    resume: 'Un accompagnement nutritionnel médical et personnalisé.',
    intro: [
      'L’alimentation influence directement la qualité de la peau, l’énergie et la silhouette. Le cabinet propose un accompagnement nutritionnel médical, personnalisé selon vos objectifs et votre mode de vie.',
      'Cette approche globale complète les soins esthétiques pour des résultats plus harmonieux et durables.',
    ],
    enBref: [
      { label: 'Durée', valeur: '45 à 60 min' },
      { label: 'Suivi', valeur: 'Régulier et personnalisé' },
      { label: 'Approche', valeur: 'Médicale et globale' },
      { label: 'Objectif', valeur: 'Résultats durables' },
    ],
    indications: [
      'Perte ou prise de poids',
      'Rééquilibrage alimentaire',
      'Alimentation et qualité de la peau',
      'Accompagnement après une grossesse',
      'Fatigue et hygiène de vie',
    ],
    deroulement: [
      'Bilan : habitudes alimentaires, antécédents, objectifs.',
      'Mesures et analyse de la composition corporelle si nécessaire.',
      'Élaboration d’un plan alimentaire réaliste et personnalisé.',
      'Consultations de suivi pour ajuster le programme.',
    ],
    conseils: {
      avant: ['Apporter vos analyses biologiques récentes si vous en avez.', 'Noter vos habitudes alimentaires sur quelques jours.'],
      apres: ['Suivre le plan progressivement et noter vos ressentis pour le suivi.'],
    },
    contreIndications: [],
    faq: [
      {
        q: 'S’agit-il d’un régime strict ?',
        r: 'Non. L’objectif est un rééquilibrage durable, adapté à vos goûts et à votre quotidien.',
      },
    ],
    associes: ['hifu', 'prp', 'skinboosters'],
  },
];

/** Treatment name with its French article, for headings ("Qu’est-ce que …", "Vos questions sur …"). */
const articles: Record<string, string> = {
  'epilation-laser': 'l’épilation laser',
  'laser-co2-fractionne': 'le laser CO2 fractionné',
  coolpeel: 'le CoolPeel',
  hifu: 'le HIFU',
  plexr: 'le Plexr',
  'toxine-botulique': 'la toxine botulique',
  'acide-hyaluronique': 'l’acide hyaluronique',
  skinboosters: 'les skinboosters',
  polynucleotides: 'les polynucléotides',
  peelings: 'les peelings médicaux',
  microneedling: 'le microneedling',
  prp: 'le PRP',
  nutrition: 'la consultation nutrition',
};

export function leNom(soin: Soin) {
  return articles[soin.slug] ?? soin.nom;
}

export function getSoin(slug: string) {
  return soins.find((s) => s.slug === slug);
}

export function getCategorie(slug: CategorieSlug) {
  return categories.find((c) => c.slug === slug)!;
}

export function soinsByCategorie(slug: CategorieSlug) {
  return soins.filter((s) => s.categorie === slug);
}

/** Concern → treatments, for the "Vos besoins" section. */
export const besoins: { label: string; soins: string[] }[] = [
  { label: 'Rides & ridules', soins: ['toxine-botulique', 'hifu', 'laser-co2-fractionne'] },
  { label: 'Taches pigmentaires', soins: ['peelings', 'coolpeel'] },
  { label: "Cicatrices d'acné", soins: ['laser-co2-fractionne', 'microneedling'] },
  { label: 'Vergetures', soins: ['laser-co2-fractionne'] },
  { label: 'Relâchement du visage', soins: ['hifu'] },
  { label: 'Paupières tombantes', soins: ['plexr'] },
  { label: 'Pilosité indésirable', soins: ['epilation-laser'] },
  { label: 'Perte de volume', soins: ['acide-hyaluronique'] },
  { label: 'Teint terne & déshydraté', soins: ['skinboosters', 'peelings'] },
  { label: 'Chute de cheveux', soins: ['prp'] },
];
