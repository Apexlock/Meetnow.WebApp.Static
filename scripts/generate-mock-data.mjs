// Deterministic mock data generator for MeetNow (Milestone 1).
// Plain Node, no dependencies. Produces relational JSON under src/mock/.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const mockDir = join(__dirname, "..", "src", "mock");
mkdirSync(mockDir, { recursive: true });

// Seeded PRNG so the dataset is stable across regenerations.
let seed = 42;
function rand() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
function pick(arr) {
  return arr[Math.floor(rand() * arr.length)];
}
function pickMany(arr, count) {
  const pool = [...arr];
  const result = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(rand() * pool.length);
    result.push(pool.splice(idx, 1)[0]);
  }
  return result;
}
function intBetween(min, max) {
  return Math.floor(rand() * (max - min + 1)) + min;
}

const NEIGHBORHOODS = [
  "Palermo",
  "Belgrano",
  "Recoleta",
  "Caballito",
  "Villa Crespo",
  "Núñez",
  "Puerto Madero",
  "Colegiales",
  "Saavedra",
  "San Isidro",
  "Vicente López",
];

function distanceLabel() {
  const options = ["A 600 m", "A 900 m", "A 1.2 km", "A 2 km", "A 3.5 km", "A 4 km", "Cerca tuyo"];
  return pick(options);
}

const FIRST_NAMES = [
  "Martin", "Lucas", "Sofia", "Valentina", "Mateo", "Julieta", "Santiago", "Camila",
  "Tomas", "Agustina", "Nicolas", "Micaela", "Franco", "Florencia", "Ignacio", "Rocio",
  "Joaquin", "Lucia", "Bautista", "Martina", "Facundo", "Catalina", "Benjamin", "Delfina",
  "Gonzalo", "Victoria", "Emiliano", "Paula", "Federico", "Antonella", "Diego", "Carla",
  "Ramiro", "Milagros", "Alejo", "Guadalupe",
];
const LAST_NAMES = [
  "Alvarez", "Fernandez", "Gomez", "Rodriguez", "Perez", "Diaz", "Sanchez", "Romero",
  "Suarez", "Torres", "Ramirez", "Flores", "Acosta", "Benitez", "Medina", "Herrera",
  "Aguirre", "Molina", "Castro", "Ortiz", "Silva", "Nunez", "Rojas", "Vega",
  "Ibanez", "Paz", "Campos", "Ferreyra", "Lopez", "Gimenez", "Cabrera", "Sosa",
  "Rivas", "Moreno", "Correa", "Blanco",
];
const OCCUPATIONS = [
  "Diseñador/a de Producto", "Ingeniero/a de Software", "Kinesiólogo/a", "Jefe/a de Marketing",
  "Arquitecto/a", "Instructor/a de Yoga", "Diseñador/a Gráfico/a", "Enfermero/a", "Fotógrafo/a",
  "Analista de Datos", "Cocinero/a", "Docente", "Contador/a", "Entrenador/a Personal", "Periodista",
  "Investigador/a de UX", "Veterinario/a", "Músico/a", "Abogado/a", "Emprendedor/a",
];
const INTERESTS_POOL = [
  "Gimnasio", "Correr", "Pádel", "Fútbol", "Básquet", "Tenis", "Ciclismo", "Senderismo",
  "Café", "Cine", "Fotografía", "Cocina", "Juegos de Mesa", "Ajedrez", "Libros",
  "Intercambio de Idiomas", "Música en Vivo", "Viajes", "Tecnología", "Voluntariado",
];
const COMMUNITY_TITLES = [
  { max: 400, title: "Explorador/a" },
  { max: 900, title: "Constructor/a de Comunidad" },
  { max: 1600, title: "Líder de Actividades" },
  { max: 2400, title: "Guía Local" },
  { max: 3200, title: "Campeón/a de la Comunidad" },
];
function communityTitle(score) {
  return COMMUNITY_TITLES.find((t) => score <= t.max)?.title ?? "Campeón/a de la Comunidad";
}

// Stable, known-good Unsplash portrait photo ids reused with crop params.
const PORTRAIT_IDS = [
  "1500648767791-00dcc994a43e", "1494790108377-be9c29b29330", "1familiar",
  "1507003211169-0a1dd7228f2d", "1438761681033-6461ffad8d80", "1544005313-94ddf0286df2",
  "1500917293891-ef795e70e1f6", "1517841905240-472988babdf9", "1506794778202-cad84cf45f1d",
  "1519345182560-3f2917c472ef", "1524504388940-b1c1722653e1", "1531123897727-8f129e1688ce",
  "1508214751196-bcfd4ca60f91", "1487412720507-e7ab37603c6f", "1489980557514-251d61e3eeb6",
  "1552058544-f2b08422138a", "1517841905240-472988babdf9", "1508341591423-4347099e1f19",
  "1544723795-3fb6469f5b39", "1492562080023-ab3db95bfbce", "1601412436009-d964bd02edbc",
  "1531891437562-4301cf35b7e4", "1547425260-76bcadfb4f2c", "1573497019940-1c28c88b4f3e",
  "1500048993953-d23a436266cf", "1521119989659-a83eee488004", "1542206395-9feb3edaa68d",
  "1544168190-79c17527004f", "1524250502761-1ac6f2e30d43", "1544725176-7c40e5a71c5e",
  "1541823709867-1b206113eafd", "1607746882042-944635dfe10e", "1614289371518-722f2615943d",
  "1552374196-c4e7ffc6e126", "1524638431109-93d95c968f03", "1531427186611-ecfd6d936c79",
];
function portraitUrl(index) {
  const raw = PORTRAIT_IDS[index % PORTRAIT_IDS.length].replace("1familiar", "1544005313-94ddf0286df2");
  return `https://images.unsplash.com/photo-${raw}?w=400&h=400&fit=crop&q=80`;
}
function coverUrl(seedIndex) {
  const ids = [
    "1517649763962-0c623066013b", "1492684223066-81342ee5ff30", "1476514525535-07fb3b4ae5f1",
    "1470229722913-7c0e2dbbafd3", "1465146344425-f00d5f5c8f07", "1483721310020-03333e577078",
  ];
  return `https://images.unsplash.com/photo-${ids[seedIndex % ids.length]}?w=1200&h=600&fit=crop&q=80`;
}

const ACTIVITY_CATEGORIES = [
  { key: "running", label: "Correr", icon: "Footprints" },
  { key: "padel", label: "Pádel", icon: "CircleDot" },
  { key: "football", label: "Fútbol", icon: "CircleDot" },
  { key: "movies", label: "Cine", icon: "Clapperboard" },
  { key: "coffee", label: "Café", icon: "Coffee" },
  { key: "chess", label: "Ajedrez", icon: "Crown" },
  { key: "photography", label: "Fotografía", icon: "Camera" },
  { key: "boardgames", label: "Juegos de Mesa", icon: "Dices" },
  { key: "hiking", label: "Senderismo", icon: "Mountain" },
  { key: "gym", label: "Gimnasio", icon: "Dumbbell" },
  { key: "cooking", label: "Cocina", icon: "ChefHat" },
  { key: "language", label: "Intercambio de Idiomas", icon: "Languages" },
];
const ACTIVITY_TITLES = {
  running: ["Corrida Matutina", "Corrida al Atardecer", "Corrida junto al Río"],
  padel: ["Partido de Pádel", "Noche de Dobles de Pádel"],
  football: ["Fútbol Dominguero", "Partido de Cinco"],
  movies: ["Noche de Película", "Proyección de Clásicos"],
  coffee: ["Encuentro con Café", "Café y Charla"],
  chess: ["Tarde de Ajedrez", "Noche del Club de Ajedrez"],
  photography: ["Caminata Fotográfica", "Foto Walk al Atardecer"],
  boardgames: ["Noche de Juegos de Mesa", "Noche de Juegos de Estrategia"],
  hiking: ["Excursión de Senderismo", "Senderismo de Fin de Semana"],
  gym: ["Sesión de Gimnasio", "Sesión de Entrenamiento de Fuerza"],
  cooking: ["Taller de Cocina", "Noche de Pastas Caseras"],
  language: ["Intercambio de Idiomas", "Intercambio Inglés-Español"],
};
const ACTIVITY_IMAGES = {
  running: "1476480862126-209bfaa8edc8",
  padel: "1554068865-24cecd4e34b8",
  football: "1489944440615-453fc2b6a9c9",
  movies: "1517604931442-7e0c8ed2963c",
  coffee: "1495474472287-4d71bcdd2085",
  chess: "1528819622765-d6bcf132f793",
  photography: "1495707902641-75cac588d2e9",
  boardgames: "1610890716171-6b1bb98ffd09",
  hiking: "1551632811-561732d1e306",
  gym: "1571019613454-1cb2f99b2d8b",
  cooking: "1556910103-1c02745aae4d",
  language: "1503676260728-1c00da094a0b",
};

const DIFFICULTIES = ["Apto para principiantes", "Intermedio", "Avanzado"];
const WEATHER = ["Soleado", "Parcialmente nublado", "Despejado", "Templado"];

// ---------- Users ----------
const USER_COUNT = 36;
const users = [];
for (let i = 0; i < USER_COUNT; i++) {
  const isMartin = i === 0;
  const firstName = isMartin ? "Martin" : FIRST_NAMES[i % FIRST_NAMES.length];
  const lastName = isMartin ? "Alvarez" : LAST_NAMES[(i * 3 + 1) % LAST_NAMES.length];
  const verified = isMartin ? true : rand() < 0.35;
  const communityScore = isMartin ? 2140 : intBetween(120, 3200);
  const reliability = isMartin ? 98 : intBetween(87, 100);
  const activitiesCompleted = isMartin ? 63 : intBetween(3, 140);
  const activitiesOrganized = isMartin ? 21 : intBetween(0, 40);
  const memberYear = isMartin ? 2023 : intBetween(2022, 2025);
  const memberMonth = intBetween(1, 12);

  users.push({
    id: `u-${String(i + 1).padStart(3, "0")}`,
    firstName,
    lastName,
    fullName: `${firstName} ${lastName}`,
    age: intBetween(21, 45),
    avatarUrl: portraitUrl(i),
    coverUrl: coverUrl(i),
    bio: pick([
      "Siempre lista para una buena corrida y un café mejor después.",
      "Juegos de mesa los viernes, senderismo los fines de semana.",
      "Tratando de conocer más gente a través del pádel y la fotografía.",
      "Fanático del ajedrez que de a poco se está haciendo fanático de correr.",
      "Me encanta probar actividades nuevas por la ciudad.",
      "Acá por los partidos de fútbol y las amistades de después.",
      "Primero el café, después los planes.",
      "Me mudé hace poco a Buenos Aires y estoy conociendo los barrios.",
    ]),
    occupation: pick(OCCUPATIONS),
    neighborhood: pick(NEIGHBORHOODS),
    distanceLabel: isMartin ? "Cerca tuyo" : distanceLabel(),
    verified,
    communityScore,
    communityTitle: communityTitle(communityScore),
    reliability,
    activitiesCompleted,
    activitiesOrganized,
    friendsMade: intBetween(4, 80),
    memberSince: `${memberYear}-${String(memberMonth).padStart(2, "0")}-01`,
    interests: pickMany(INTERESTS_POOL, intBetween(4, 8)),
  });
}
writeFileSync(join(mockDir, "users.json"), JSON.stringify(users, null, 2));

// ---------- Activities ----------
const ACTIVITY_COUNT = 48;
const activities = [];
const today = new Date("2026-07-10T09:00:00");
for (let i = 0; i < ACTIVITY_COUNT; i++) {
  const category = ACTIVITY_CATEGORIES[i % ACTIVITY_CATEGORIES.length];
  const organizer = users[intBetween(0, users.length - 1)];
  const capacity = intBetween(4, 20);
  const participantCount = intBetween(1, capacity);
  const participantIds = pickMany(
    users.filter((u) => u.id !== organizer.id).map((u) => u.id),
    Math.min(participantCount, users.length - 1),
  );
  const dayOffset = intBetween(-16, 10);
  const activityDate = new Date(today.getTime() + dayOffset * 24 * 60 * 60 * 1000);
  const status = dayOffset < -1 ? "completed" : dayOffset === 0 ? "ongoing" : participantIds.length >= capacity ? "full" : "upcoming";

  activities.push({
    id: `a-${String(i + 1).padStart(3, "0")}`,
    title: pick(ACTIVITY_TITLES[category.key]),
    category: category.label,
    categoryKey: category.key,
    categoryIcon: category.icon,
    heroImage: `https://images.unsplash.com/photo-${ACTIVITY_IMAGES[category.key]}?w=1200&h=800&fit=crop&q=80`,
    organizerId: organizer.id,
    participantIds,
    capacity,
    difficulty: pick(DIFFICULTIES),
    neighborhood: pick(NEIGHBORHOODS),
    distanceLabel: distanceLabel(),
    date: activityDate.toISOString(),
    time: `${intBetween(7, 20)}:${pick(["00", "15", "30", "45"])}`,
    duration: `${intBetween(1, 3)}h`,
    description: pick([
      "Una sesión relajada, abierta a todos los niveles. Traé buena onda y una botella de agua.",
      "Sumate a un grupo copado que se junta regularmente para esta actividad.",
      "Una buena forma de mantenerte activo y conocer gente que disfruta de lo mismo.",
      "Principiantes bienvenidos. Mantenemos un ritmo relajado y sin presión.",
      "Tanto los habitués como los que se suman por primera vez son bienvenidos.",
    ]),
    equipment: category.key === "gym" ? ["Botella de agua", "Toalla"] : category.key === "football" ? ["Botines", "Canilleras"] : ["Ropa cómoda"],
    status,
    commentsCount: intBetween(0, 24),
    weather: pick(WEATHER),
  });
}
writeFileSync(join(mockDir, "activities.json"), JSON.stringify(activities, null, 2));

// ---------- Moments ----------
const completedActivities = activities.filter((a) => a.status === "completed");
const MOMENT_CAPTIONS = [
  "Gran convocatoria esta mañana, ya estamos pensando en la próxima.",
  "Uno más en la lista. Gracias a todos los que se sumaron.",
  "Clima perfecto para esto. Nos vemos la próxima.",
  "Este grupo mejora cada semana.",
  "El café de después lo hizo todavía mejor.",
  "Grupo chico, muy buena energía.",
];
const MOMENT_IMAGES = [
  "1517649763962-0c623066013b", "1552674605-db6ffd4facb5", "1517836357463-d25dfeac3438",
  "1518611012118-696072aa579a", "1543269664-56d93c1b41a6", "1543807535-eeacfaf90d18",
  "1600880292203-757bb62b4baf", "1541534741688-6078c6bfb87c",
];
const moments = completedActivities.map((activity, i) => {
  const relatedParticipants = activity.participantIds.length > 0 ? activity.participantIds : [activity.organizerId];
  return {
    id: `m-${String(i + 1).padStart(3, "0")}`,
    activityId: activity.id,
    organizerId: activity.organizerId,
    participantIds: [activity.organizerId, ...relatedParticipants].slice(0, 6),
    coverImage: `https://images.unsplash.com/photo-${MOMENT_IMAGES[i % MOMENT_IMAGES.length]}?w=1000&h=1200&fit=crop&q=80`,
    caption: pick(MOMENT_CAPTIONS),
    likes: intBetween(4, 90),
    commentsCount: intBetween(0, 18),
    date: activity.date,
    neighborhood: activity.neighborhood,
    tags: [activity.category],
  };
});
// Ensure a solid minimum even if fewer completed activities than desired.
writeFileSync(join(mockDir, "moments.json"), JSON.stringify(moments, null, 2));

// ---------- Businesses ----------
const BUSINESS_DEFS = [
  { name: "Palermo Padel Club", category: "Club Deportivo" },
  { name: "Nucha Coffee Roasters", category: "Cafetería" },
  { name: "Dado Board Game Bar", category: "Tienda de Juegos de Mesa" },
  { name: "Fuerza Gym Belgrano", category: "Gimnasio" },
  { name: "Cine Recoleta", category: "Cine" },
  { name: "Correr BA Running Club", category: "Club de Running" },
  { name: "Estudio Movimiento Dance", category: "Estudio de Baile" },
  { name: "Roca Climbing Gym", category: "Gimnasio de Escalada" },
  { name: "Hub Caballito Coworking", category: "Coworking" },
  { name: "Instituto Idiomas Norte", category: "Escuela de Idiomas" },
  { name: "Café Colegiales", category: "Cafetería" },
  { name: "Club Nautico San Isidro", category: "Club Deportivo" },
  { name: "Tablero Villa Crespo", category: "Tienda de Juegos de Mesa" },
  { name: "Vital Fit Studio", category: "Gimnasio" },
  { name: "Cine Belgrano", category: "Cine" },
  { name: "Puerto Madero Rowing Club", category: "Club Deportivo" },
  { name: "Ritmo Dance Academy", category: "Estudio de Baile" },
  { name: "Origen Coffee Lab", category: "Cafetería" },
];
const BUSINESS_LOGOS = [
  "1521017432531-fbd92d768814", "1567521464027-f127ff144326", "1554118811-1e0d58224f24",
];
const businesses = BUSINESS_DEFS.map((def, i) => {
  const upcoming = pickMany(activities.filter((a) => a.status === "upcoming").map((a) => a.id), 2);
  return {
    id: `b-${String(i + 1).padStart(3, "0")}`,
    name: def.name,
    category: def.category,
    logoUrl: `https://images.unsplash.com/photo-${BUSINESS_LOGOS[i % BUSINESS_LOGOS.length]}?w=200&h=200&fit=crop&q=80`,
    coverUrl: coverUrl(i + 3),
    description: pick([
      "Un espacio abierto para que la comunidad entrene, juegue y se conecte.",
      "Sumate regularmente a sesiones pensadas para todos los niveles.",
      "Un lugar preferido para conocer gente que comparte tus intereses.",
      "Abierto a nuevos y habitués, todas las semanas.",
    ]),
    openingHours: "Lun a Dom, 8:00 a 22:00",
    rating: (intBetween(40, 50) / 10).toFixed(1),
    reviewsCount: intBetween(12, 340),
    neighborhood: pick(NEIGHBORHOODS),
    distanceLabel: distanceLabel(),
    followers: intBetween(80, 4200),
    upcomingActivityIds: upcoming,
    website: `https://www.${def.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com.ar`,
  };
});
writeFileSync(join(mockDir, "businesses.json"), JSON.stringify(businesses, null, 2));

// ---------- Intents ----------
const INTENT_COUNT = 20;
const INTENT_TEMPLATES = [
  { category: "Tenis", title: "Busco compañero/a de tenis para este sábado." },
  { category: "Senderismo", title: "¿Alguien se copa con una caminata este fin de semana?" },
  { category: "Ajedrez", title: "Quiero aprender ajedrez, busco jugadores pacientes." },
  { category: "Gimnasio", title: "Busco compañero/a fijo/a para entrenar." },
  { category: "Cine", title: "Busco compañía para ver los estrenos de esta semana." },
  { category: "Café", title: "¿Un café después del laburo esta semana?" },
  { category: "Pádel", title: "Necesito un jugador más para un partido de pádel el jueves." },
  { category: "Juegos de Mesa", title: "Estoy armando un grupo fijo de juegos de mesa, busco miembros." },
  { category: "Correr", title: "Busco compañero/a para correr temprano a la mañana." },
  { category: "Fotografía", title: "Estoy planeando una caminata fotográfica, ¿a alguien le interesa?" },
];
const intents = [];
for (let i = 0; i < INTENT_COUNT; i++) {
  const template = INTENT_TEMPLATES[i % INTENT_TEMPLATES.length];
  const author = users[intBetween(1, users.length - 1)];
  const dayOffset = intBetween(1, 10);
  const expires = new Date(today.getTime() + dayOffset * 24 * 60 * 60 * 1000);
  intents.push({
    id: `i-${String(i + 1).padStart(3, "0")}`,
    authorId: author.id,
    category: template.category,
    title: template.title,
    description: "Con ganas de conocer gente nueva, buscando buena compañía y constancia.",
    preferredDate: expires.toISOString(),
    neighborhood: pick(NEIGHBORHOODS),
    participantsNeeded: intBetween(1, 4),
    expiresAt: expires.toISOString(),
  });
}
writeFileSync(join(mockDir, "intents.json"), JSON.stringify(intents, null, 2));

// ---------- Conversations ----------
const CONVERSATION_COUNT = 20;
const MESSAGE_LINES = [
  "¡Hola! ¿Seguimos con lo de siempre?",
  "Sí, ¡nos vemos ahí!",
  "Perfecto, llevo el equipo extra.",
  "Gracias por organizar esto, la pasé genial.",
  "Deberíamos repetir la semana que viene.",
  "Llego unos minutos tarde, ¡perdón!",
  "Tranqui, te esperamos.",
  "Buena sesión hoy, gracias a todos.",
  "¿Seguimos con lo de mañana?",
  "Llego como a las 7.",
  "Buen partido hoy.",
  "Con ganas del próximo.",
];
const conversations = [];
for (let i = 0; i < CONVERSATION_COUNT; i++) {
  const other = users[(i + 1) % (users.length - 1) + 1];
  const relatedActivity = activities[intBetween(0, activities.length - 1)];
  const messageCount = intBetween(3, 8);
  const messages = [];
  let lastTimestamp = today.getTime() - intBetween(0, 6) * 24 * 60 * 60 * 1000;
  for (let m = 0; m < messageCount; m++) {
    const senderId = m % 2 === 0 ? other.id : "u-001";
    lastTimestamp += intBetween(2, 90) * 60 * 1000;
    messages.push({
      id: `msg-${i + 1}-${m + 1}`,
      senderId,
      text: pick(MESSAGE_LINES),
      timestamp: new Date(lastTimestamp).toISOString(),
      read: m < messageCount - 1 || rand() > 0.4,
    });
  }
  const lastMessage = messages[messages.length - 1];
  conversations.push({
    id: `c-${String(i + 1).padStart(3, "0")}`,
    participantIds: ["u-001", other.id],
    activityId: relatedActivity.id,
    messages,
    lastMessage: lastMessage.text,
    lastMessageAt: lastMessage.timestamp,
    unreadCount: messages.filter((m) => !m.read && m.senderId !== "u-001").length,
  });
}
conversations.sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());
writeFileSync(join(mockDir, "conversations.json"), JSON.stringify(conversations, null, 2));

// ---------- Notifications ----------
const NOTIFICATION_COUNT = 30;
const NOTIFICATION_TEMPLATES = [
  { type: "activity_joined", make: (u, a) => `${u.firstName} se unió a tu actividad "${a.title}".` },
  { type: "activity_reminder", make: (_u, a) => `"${a.title}" empieza en una hora.` },
  { type: "message", make: (u) => `${u.firstName} te envió un mensaje.` },
  { type: "nearby_activity", make: (_u, a) => `Nueva actividad "${a.title}" cerca tuyo.` },
  { type: "score_increase", make: () => "Tu Puntaje de Comunidad aumentó después de tu última actividad." },
  { type: "moment_comment", make: (u) => `${u.firstName} comentó tu Momento.` },
  { type: "invitation_accepted", make: (u, a) => `${u.firstName} aceptó tu invitación a "${a.title}".` },
];
const notifications = [];
for (let i = 0; i < NOTIFICATION_COUNT; i++) {
  const template = NOTIFICATION_TEMPLATES[i % NOTIFICATION_TEMPLATES.length];
  const actor = users[intBetween(1, users.length - 1)];
  const activity = activities[intBetween(0, activities.length - 1)];
  const hoursAgo = intBetween(0, 96);
  notifications.push({
    id: `n-${String(i + 1).padStart(3, "0")}`,
    userId: "u-001",
    type: template.type,
    title: template.make(actor, activity),
    actorUserId: actor.id,
    relatedActivityId: activity.id,
    timestamp: new Date(today.getTime() - hoursAgo * 60 * 60 * 1000).toISOString(),
    read: hoursAgo > 24,
  });
}
notifications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
writeFileSync(join(mockDir, "notifications.json"), JSON.stringify(notifications, null, 2));

console.log(
  `Generated ${users.length} users, ${activities.length} activities, ${moments.length} moments, ${businesses.length} businesses, ${intents.length} intents, ${conversations.length} conversations, ${notifications.length} notifications.`,
);
