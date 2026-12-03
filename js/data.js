// Game data: 5 story chapters, fashion design catalog, client profiles, Instagram campaigns, and upgrades

window.GAME_DATA = {
  chapters: [
    {
      id: 1,
      badge: "Cap. 1 · El sueño comienza",
      title: "El sueño comienza",
      story:
        "Hoy recibes las llaves de tu primera boutique en el corazón del distrito creativo. Las cajas aún esperan ser abiertas, el maniquí busca su mejor ángulo y el letrero de entrada pide a gritos anunciar tu apertura.",
      quote: "«Toda gran casa de moda nació con una mujer valiente y una aguja.»",
      missionTitle: "Prepara tu primera boutique",
      missionDesc: "Recorre el local moviendo el ratón y haz clic izquierdo en los elementos pendientes.",
      tasks: [
        { id: "c1_boxes", label: "Desempacar cajas de inauguración", done: false },
        { id: "c1_mannequin", label: "Preparar el maniquí de vitrina", done: false },
        { id: "c1_sign", label: "Girar el letrero a «ABIERTO»", done: false }
      ]
    },
    {
      id: 2,
      badge: "Cap. 2 · La primera colección",
      title: "La primera colección",
      story:
        "¡Las puertas están abiertas y el atelier huele a café recién hecho y telas finas! Es momento de dar vida a tu primera colección cápsula combinando siluetas, colores y tejidos que enamoren a tus futuras clientas.",
      quote: "«Vestirse bien es una forma cotidiana de amor propio.»",
      missionTitle: "Diseña tu colección cápsula",
      missionDesc: "Haz clic en tu Mesa de Diseño para confeccionar 3 prendas únicas.",
      tasks: [
        { id: "c2_design1", label: "Diseñar 1.ª prenda en la Mesa de Diseño", done: false },
        { id: "c2_design2", label: "Diseñar 2.ª prenda con otro color", done: false },
        { id: "c2_design3", label: "Completar la minicolección (3 prendas)", done: false }
      ]
    },
    {
      id: 3,
      badge: "Cap. 3 · Clientas con estilo",
      title: "Clientas con estilo",
      story:
        "La noticia de Atelier Éclat corre por la ciudad. Mujeres entre 20 y 40 años llegan buscando asesoría real: quieren sentirse seguras, luminosas y auténticas en sus momentos especiales.",
      quote: "«No vendemos ropa; revelamos la mejor versión de quien la lleva.»",
      missionTitle: "Supera desafíos de vestuario",
      missionDesc: "Haz clic izquierdo sobre las clientas que entran a la boutique y elige la prenda ideal.",
      tasks: [
        { id: "c3_client1", label: "Asesorar a tu 1.ª clienta", done: false },
        { id: "c3_client2", label: "Asesorar a tu 2.ª clienta", done: false },
        { id: "c3_client3", label: "Lograr 3 asesorías exitosas", done: false }
      ]
    },
    {
      id: 4,
      badge: "Cap. 4 · Conquista Instagram",
      title: "Conquista Instagram",
      story:
        "Tu boutique ya tiene clientas fieles, pero el mundo digital espera descubrir tu sello. Usa el Rincón Creativo con aro de luz para lanzar campañas visuales y atraer nuevas compradoras.",
      quote: "«Una buena historia en redes convierte una boutique local en un objeto de deseo.»",
      missionTitle: "Haz viral tu marca",
      missionDesc: "Haz clic en el Rincón Instagram y publica campañas para crecer en seguidores.",
      tasks: [
        { id: "c4_post1", label: "Publicar tu 1.ª campaña en Instagram", done: false },
        { id: "c4_post2", label: "Publicar una 2.ª campaña con filtro", done: false },
        { id: "c4_followers", label: "Alcanzar 500 seguidores en Instagram", done: false }
      ]
    },
    {
      id: 5,
      badge: "Cap. 5 · Fashion Empire",
      title: "Fashion Empire",
      story:
        "¡Revistas de moda y compradoras VIP hablan de Atelier Éclat! Invierte tus ganancias en expandir la boutique, inaugurar el Lounge VIP y consolidar tu propio imperio de moda.",
      quote: "«El verdadero lujo es crear un imperio fiel a tu visión.»",
      missionTitle: "Construye tu Imperio de Moda",
      missionDesc: "Haz clic en el Mostrador de Expansión para desbloquear mejoras de lujo.",
      tasks: [
        { id: "c5_upgrade1", label: "Desbloquear 1.ª expansión de boutique", done: false },
        { id: "c5_upgrade2", label: "Desbloquear 2.ª expansión de boutique", done: false },
        { id: "c5_empire", label: "Alcanzar 80 de Prestigio y 3 expansiones", done: false }
      ]
    }
  ],

  garmentTypes: [
    { id: "dress", name: "Vestido Midi", basePrice: 185, tags: ["Elegante", "Romántico", "Cóctel"], cost: 75 },
    { id: "blazer", name: "Blazer Sastre", basePrice: 220, tags: ["Ejecutivo", "Chic", "Sofisticado"], cost: 90 },
    { id: "silkset", name: "Conjunto Seda", basePrice: 205, tags: ["Lujo", "Fluido", "Noche"], cost: 85 },
    { id: "skirt", name: "Falda Plisada", basePrice: 155, tags: ["Fresco", "Urbano", "Versátil"], cost: 60 },
    { id: "gown", name: "Vestido Gala", basePrice: 310, tags: ["Lujo", "Noche", "Elegante"], cost: 130 },
    { id: "trench", name: "Abrigo Trench", basePrice: 245, tags: ["Sofisticado", "Urbano", "Ejecutivo"], cost: 105 },
    { id: "jumpsuit", name: "Jumpsuit Chic", basePrice: 215, tags: ["Chic", "Versátil", "Cóctel"], cost: 88 },
    { id: "corsetset", name: "Corsé & Palazzo", basePrice: 240, tags: ["Romántico", "Fluido", "Noche"], cost: 95 }
  ],

  colors: [
    { id: "rose", name: "Rosa Empolvado", hex: "#d9929b", accent: "#f3d4d8", mood: "Romántico" },
    { id: "terracotta", name: "Terracota Chic", hex: "#c26b4e", accent: "#ecc2b1", mood: "Cálido" },
    { id: "emerald", name: "Verde Esmeralda", hex: "#2f6e5c", accent: "#a8d3c4", mood: "Sofisticado" },
    { id: "champagne", name: "Champán Dorado", hex: "#d8b989", accent: "#f7ebd6", mood: "Lujo" },
    { id: "noir", name: "Negro Clásico", hex: "#2e2426", accent: "#9e8e91", mood: "Ejecutivo" },
    { id: "ivory", name: "Marfil Satinado", hex: "#efe6dc", accent: "#d1beab", mood: "Fresco" },
    { id: "lavender", name: "Lavanda Pastel", hex: "#b89fd4", accent: "#e8ddf5", mood: "Romántico" },
    { id: "midnight", name: "Azul Medianoche", hex: "#24345a", accent: "#8ea2cf", mood: "Noche" },
    { id: "burgundy", name: "Borgoña Vino", hex: "#7a263a", accent: "#d18a9b", mood: "Elegante" },
    { id: "coral", name: "Coral Vibrante", hex: "#e67367", accent: "#fbd0ca", mood: "Fresco" },
    { id: "sage", name: "Verde Salvia", hex: "#8aa38c", accent: "#d4e3d5", mood: "Versátil" },
    { id: "rosegold", name: "Oro Rosa", hex: "#d69f8c", accent: "#f8dfd6", mood: "Lujo" },
    { id: "sky", name: "Azul Cielo", hex: "#8ab6d6", accent: "#d9ebf7", mood: "Fresco" },
    { id: "plum", name: "Ciruela Imperial", hex: "#5a3250", accent: "#b88cae", mood: "Sofisticado" }
  ],

  fabrics: [
    { id: "silk", name: "Seda Natural", bonus: 35, tag: "Fluido" },
    { id: "linen", name: "Lino Orgánico", bonus: 20, tag: "Fresco" },
    { id: "velvet", name: "Terciopelo", bonus: 45, tag: "Noche" },
    { id: "tweed", name: "Tweed Francés", bonus: 40, tag: "Ejecutivo" },
    { id: "lace", name: "Encaje Floral", bonus: 50, tag: "Romántico" },
    { id: "satin", name: "Satén Brillante", bonus: 42, tag: "Lujo" }
  ],

  clientProfiles: [
    {
      name: "Camila Mendoza (32)",
      emoji: "👩🏽‍💼",
      occasion: "Reunión Directiva",
      quote: "Tengo una presentación clave mañana y quiero proyectar seguridad sin perder feminidad.",
      desiredTags: ["Ejecutivo", "Sofisticado", "Chic"],
      preferredColors: ["noir", "emerald", "champagne"],
      budget: 260,
      skin: "#d8a584",
      hair: "#2d1d1a"
    },
    {
      name: "Lucía Fernández (27)",
      emoji: "👩🏻‍🎨",
      occasion: "Cita de Atardecer",
      quote: "Busco algo romántico con movimiento, que me haga sentir radiante apenas entre al lugar.",
      desiredTags: ["Romántico", "Fluido", "Elegante"],
      preferredColors: ["rose", "ivory", "terracotta"],
      budget: 230,
      skin: "#f1ccb5",
      hair: "#6d3f2b"
    },
    {
      name: "Sofía Restrepo (36)",
      emoji: "👩🏾‍💻",
      occasion: "Cóctel de Galería",
      quote: "Quiero una pieza con presencia y textura de lujo para la inauguración de arte.",
      desiredTags: ["Lujo", "Noche", "Cóctel"],
      preferredColors: ["emerald", "noir", "champagne"],
      budget: 290,
      skin: "#9f684c",
      hair: "#1d1617"
    },
    {
      name: "Valentina Ruiz (24)",
      emoji: "👩🏼‍🎤",
      occasion: "Brunch con Amigas",
      quote: "Algo fresco, chic y cómodo para fotos al aire libre este domingo.",
      desiredTags: ["Fresco", "Urbano", "Versátil"],
      preferredColors: ["ivory", "rose", "terracotta"],
      budget: 200,
      skin: "#f6d8c3",
      hair: "#c9975b"
    }
  ],

  instaFilters: [
    { id: "golden", name: "Hora Dorada", followerBonus: 130, cssFilter: "sepia(0.18) saturate(1.15) brightness(1.06)" },
    { id: "editorial", name: "Editorial Vogue", followerBonus: 160, cssFilter: "contrast(1.12) saturate(0.95)" },
    { id: "blush", name: "Brisa Rosa", followerBonus: 145, cssFilter: "saturate(1.1) hue-rotate(-6deg) brightness(1.04)" }
  ],

  instaCampaigns: [
    {
      id: "reel",
      name: "Reel «Cómo combinarlo»",
      caption: "3 formas de llevar tu pieza favorita de Atelier Éclat ✨ ¿Cuál es tu mood hoy? #ModaFemenina #AtelierEclat",
      followers: 150,
      rep: 12
    },
    {
      id: "story",
      name: "Detrás de cámaras",
      caption: "Del boceto a tu armario: cada puntada celebra tu estilo único 🧵💫 #DiseñoDeAutor",
      followers: 120,
      rep: 15
    },
    {
      id: "vip",
      name: "Editorial Lookbook",
      caption: "Nueva cápsula limitada ya disponible en boutique. Ven a probártela 🥂👗 #FashionEmpire",
      followers: 190,
      rep: 18
    }
  ],

  upgrades: [
    {
      id: "chandelier",
      name: "Lámpara Araña de Cristal",
      icon: "🕯️",
      desc: "Iluminación cálida de alta costura que eleva el prestigio de toda la boutique (+18 Prestigio).",
      cost: 240,
      repGain: 18
    },
    {
      id: "lounge",
      name: "Lounge VIP con Champagne",
      icon: "🛋️",
      desc: "Un sofá terciopelo rosa para tus clientas VIP. Aumenta las propinas (+22 Prestigio).",
      cost: 340,
      repGain: 22
    },
    {
      id: "runway",
      name: "Vitrina & Mini Pasarela",
      icon: "✨",
      desc: "Un podio iluminado con espejo dorado que consagra tu marca (+30 Prestigio).",
      cost: 460,
      repGain: 30
    }
  ]
};
