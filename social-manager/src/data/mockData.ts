/* ════════════════════════════════════════════
   MOCK DATA — social-manager
   ÚNICO archivo con todos los datos del sistema.
   Nunca dupliques datos en otros archivos.
   ════════════════════════════════════════════ */

import type {
  User, Role, Privilege, Category, Specialty,
  SocialNetwork, Brand, Campaign, Post, PostMetrics,
  DigitalScore, AuditEntry, Report, CampaignInvitation,
} from "@/types";

/* ══════════════════════════════════════════
   CATÁLOGOS
   ══════════════════════════════════════════ */

export const PRIVILEGES: Privilege[] = [
  { code: "users:manage",    name: "Gestionar usuarios y roles",  module: "Configuración" },
  { code: "brands:manage",   name: "Configurar marcas y perfiles", module: "Marcas" },
  { code: "catalogs:manage", name: "Gestionar catálogos",          module: "Configuración" },
  { code: "post:create",     name: "Crear publicación",            module: "Publicaciones" },
  { code: "post:schedule",   name: "Programar publicación",        module: "Calendario" },
  { code: "post:approve",    name: "Aprobar publicación",          module: "Aprobación" },
  { code: "post:reject",     name: "Rechazar publicación",         module: "Aprobación" },
  { code: "post:publish",    name: "Publicar contenido",           module: "Publicaciones" },
  { code: "campaigns:manage",name: "Gestionar campañas",           module: "Campañas" },
  { code: "metrics:view",    name: "Ver métricas",                 module: "Métricas" },
  { code: "score:view",      name: "Ver score digital",            module: "Score" },
  { code: "reports:export",  name: "Exportar reporte",             module: "Reportes" },
];

export const ROLES: Role[] = [
  {
    id: "role-1", name: "Administrador", code: "admin",
    privileges: PRIVILEGES.map(p => p.code),
  },
  {
    id: "role-2", name: "Community Manager", code: "community_manager",
    privileges: ["post:create","post:schedule","post:publish","campaigns:manage","metrics:view","score:view"],
  },
  {
    id: "role-3", name: "Diseñador / Editor", code: "designer",
    privileges: ["post:create"],
  },
  {
    id: "role-4", name: "Cliente / Marca", code: "client",
    privileges: ["post:approve","post:reject","metrics:view","score:view","reports:export"],
  },
];

export const CATEGORIES: Category[] = [
  { id: "cat-1",  name: "Medicina" },
  { id: "cat-2",  name: "Veterinaria" },
  { id: "cat-3",  name: "Moda y belleza" },
  { id: "cat-4",  name: "Tecnología" },
  { id: "cat-5",  name: "Gastronomía" },
  { id: "cat-6",  name: "Fitness" },
  { id: "cat-7",  name: "Educación" },
  { id: "cat-8",  name: "Entretenimiento" },
  { id: "cat-9",  name: "Finanzas" },
  { id: "cat-10", name: "Viajes" },
];

export const SPECIALTIES: Specialty[] = [
  { id: "sp-1",  name: "Creación de videos" },
  { id: "sp-2",  name: "Diseño de imágenes" },
  { id: "sp-3",  name: "Diseño de posters" },
  { id: "sp-4",  name: "Redacción de copy" },
  { id: "sp-5",  name: "Animación" },
  { id: "sp-6",  name: "Fotografía" },
  { id: "sp-7",  name: "Gestión de comunidad" },
  { id: "sp-8",  name: "Estrategia de contenido" },
];

export const SOCIAL_NETWORKS: SocialNetwork[] = [
  { id: "sn-1", name: "Instagram", code: "instagram", engagementRateBase: 3.50 },
  { id: "sn-2", name: "TikTok",    code: "tiktok",    engagementRateBase: 5.00 },
  { id: "sn-3", name: "LinkedIn",  code: "linkedin",  engagementRateBase: 2.50 },
  { id: "sn-4", name: "Facebook",  code: "facebook",  engagementRateBase: 1.50 },
  { id: "sn-5", name: "X",         code: "x",         engagementRateBase: 2.00 },
  { id: "sn-6", name: "YouTube",   code: "youtube",   engagementRateBase: 1.80 },
];

/* ══════════════════════════════════════════
   USUARIOS
   categories y specialties son objetos resueltos {id,name} —
   el back los devuelve así para evitar lookups N+1 en el front.
   ══════════════════════════════════════════ */

export const USERS: User[] = [
  {
    id: "u-1", name: "Administrador Sistema", email: "admin@socialscore.mx",
    role: "admin", categories: [], specialties: [], createdAt: "2025-01-10",
  },
  {
    id: "u-2", name: "Sofía Ramírez", email: "sofia@socialscore.mx",
    role: "community_manager",
    categories: [
      { id: "cat-4", name: "Tecnología" },
      { id: "cat-8", name: "Entretenimiento" },
    ],
    specialties: [
      { id: "sp-4", name: "Redacción de copy" },
      { id: "sp-7", name: "Gestión de comunidad" },
      { id: "sp-8", name: "Estrategia de contenido" },
    ],
    createdAt: "2025-01-15",
  },
  {
    id: "u-3", name: "Diego Flores", email: "diego@socialscore.mx",
    role: "community_manager",
    categories: [
      { id: "cat-5", name: "Gastronomía" },
      { id: "cat-3", name: "Moda y belleza" },
    ],
    specialties: [
      { id: "sp-4", name: "Redacción de copy" },
      { id: "sp-8", name: "Estrategia de contenido" },
    ],
    createdAt: "2025-01-20",
  },
  {
    id: "u-4", name: "Valentina Cruz", email: "val@socialscore.mx",
    role: "designer",
    categories: [
      { id: "cat-3", name: "Moda y belleza" },
      { id: "cat-8", name: "Entretenimiento" },
    ],
    specialties: [
      { id: "sp-1", name: "Creación de videos" },
      { id: "sp-2", name: "Diseño de imágenes" },
      { id: "sp-3", name: "Diseño de posters" },
      { id: "sp-6", name: "Fotografía" },
    ],
    createdAt: "2025-02-01",
  },
  {
    id: "u-5", name: "Mateo Sánchez", email: "mateo@socialscore.mx",
    role: "designer",
    categories: [
      { id: "cat-4", name: "Tecnología" },
      { id: "cat-9", name: "Finanzas" },
    ],
    specialties: [
      { id: "sp-2", name: "Diseño de imágenes" },
      { id: "sp-3", name: "Diseño de posters" },
      { id: "sp-5", name: "Animación" },
    ],
    createdAt: "2025-02-10",
  },
  {
    id: "u-6", name: "Empresa Nova Tech", email: "hola@novatech.mx",
    role: "client", accountType: "empresa",
    categories: [{ id: "cat-4", name: "Tecnología" }],
    specialties: [],
    createdAt: "2025-02-15",
  },
  {
    id: "u-7", name: "Cocina Gourmet MX", email: "contacto@cocinagourmet.mx",
    role: "client", accountType: "empresa",
    categories: [{ id: "cat-5", name: "Gastronomía" }],
    specialties: [],
    createdAt: "2025-03-01",
  },
  {
    id: "u-8", name: "FitLife Studio", email: "info@fitlife.mx",
    role: "client", accountType: "personal",
    categories: [{ id: "cat-6", name: "Fitness" }],
    specialties: [],
    createdAt: "2025-03-10",
  },
];

/* Usuario simulado logueado — cambiar para simular distintos roles */
export const CURRENT_USER: User = USERS[1]; // Sofía (CM) — cambiar índice para otro rol

/* ══════════════════════════════════════════
   MARCAS
   ══════════════════════════════════════════ */

export const BRANDS: Brand[] = [
  {
    id: "b-1", name: "Nova Tech", type: "brand", ownerId: "u-6",
    categories: ["cat-4"],
    networks: [
      { id: "bp-1", brandId: "b-1", networkCode: "instagram", handle: "@novatech_mx", followers: 12400 },
      { id: "bp-2", brandId: "b-1", networkCode: "linkedin",  handle: "nova-tech-mx",  followers: 3200  },
      { id: "bp-3", brandId: "b-1", networkCode: "x",         handle: "@novatech_mx", followers: 980   },
    ],
    latestScore: { period: "2025-04", total: 77.6 },
    createdAt: "2025-02-16",
  },
  {
    id: "b-2", name: "Cocina Gourmet", type: "brand", ownerId: "u-7",
    categories: ["cat-5"],
    networks: [
      { id: "bp-4", brandId: "b-2", networkCode: "instagram", handle: "@cocinagourmet", followers: 28700 },
      { id: "bp-5", brandId: "b-2", networkCode: "tiktok",    handle: "@cocinagourmet", followers: 54100 },
      { id: "bp-6", brandId: "b-2", networkCode: "facebook",  handle: "CocinaGourmetMX", followers: 9300 },
    ],
    latestScore: { period: "2025-05", total: 91.2 },
    createdAt: "2025-03-02",
  },
  {
    id: "b-3", name: "FitLife Studio", type: "profile", ownerId: "u-8",
    categories: ["cat-6"],
    networks: [
      { id: "bp-7", brandId: "b-3", networkCode: "instagram", handle: "@fitlife_studio", followers: 19200 },
      { id: "bp-8", brandId: "b-3", networkCode: "tiktok",    handle: "@fitlife.mx",     followers: 31500 },
    ],
    latestScore: { period: "2025-05", total: 77.6 },
    createdAt: "2025-03-11",
  },
];

/* ══════════════════════════════════════════
   CAMPAÑAS
   ══════════════════════════════════════════ */

export const CAMPAIGNS: Campaign[] = [
  {
    id: "c-1", brandId: "b-1", name: "Lanzamiento App v2.0",
    objective: "Generar awareness del nuevo lanzamiento de producto entre audiencias tech",
    categories: ["cat-4"], startDate: "2025-04-01", endDate: "2025-05-31",
    status: "active", postsCount: 18,
    team: [
      { userId: "u-2", role: "community_manager", name: "Sofía Ramírez" },
      { userId: "u-4", role: "designer",          name: "Valentina Cruz" },
      { userId: "u-5", role: "designer",          name: "Mateo Sánchez" },
    ],
  },
  {
    id: "c-2", brandId: "b-2", name: "Festival de Sabores Verano",
    objective: "Promover el menú de temporada y aumentar reservaciones en un 30%",
    categories: ["cat-5"], startDate: "2025-05-01", endDate: "2025-07-31",
    status: "active", postsCount: 24,
    team: [
      { userId: "u-3", role: "community_manager", name: "Diego Flores" },
      { userId: "u-4", role: "designer",          name: "Valentina Cruz" },
    ],
  },
  {
    id: "c-3", brandId: "b-3", name: "Reto 30 Días Fit",
    objective: "Aumentar membresías a través de reto viral en redes sociales",
    categories: ["cat-6"], startDate: "2025-06-01", endDate: "2025-06-30",
    status: "active", postsCount: 30,
    team: [
      { userId: "u-2", role: "community_manager", name: "Sofía Ramírez" },
      { userId: "u-5", role: "designer",          name: "Mateo Sánchez" },
    ],
  },
];

/* ══════════════════════════════════════════
   PUBLICACIONES
   brandProfileId referencia el brand_profile (marca + red social).
   campaignId es null si la publicación no pertenece a ninguna campaña.
   ══════════════════════════════════════════ */

export const POSTS: Post[] = [
  {
    id: "p-1", campaignId: "c-1", brandId: "b-1", brandProfileId: "bp-1",
    networkCode: "instagram",
    content: "🚀 ¡Llegó la App v2.0 con todo! Interfaz rediseñada, velocidad 3x y modo oscuro. Descárgala ahora en el link de bio.",
    status: "published", publishedAt: "2025-04-10T09:00:00Z",
    createdBy: "u-4", createdAt: "2025-04-08T14:00:00Z",
    statusHistory: [
      { status: "draft",     actorId: "u-4", actorName: "Valentina Cruz",    date: "2025-04-08T14:00:00Z" },
      { status: "review",    actorId: "u-2", actorName: "Sofía Ramírez",     date: "2025-04-08T16:30:00Z" },
      { status: "approved",  actorId: "u-6", actorName: "Nova Tech",         date: "2025-04-09T10:00:00Z" },
      { status: "scheduled", actorId: "u-2", actorName: "Sofía Ramírez",     date: "2025-04-09T10:30:00Z" },
      { status: "published", actorId: "u-2", actorName: "Sofía Ramírez",     date: "2025-04-10T09:00:00Z" },
    ],
  },
  {
    id: "p-2", campaignId: "c-1", brandId: "b-1", brandProfileId: "bp-2",
    networkCode: "linkedin",
    content: "Estamos orgullosos de anunciar el lanzamiento de Nova Tech App v2.0. Esta versión incorpora mejoras significativas en rendimiento y una experiencia de usuario completamente rediseñada.",
    status: "approved", createdBy: "u-2", createdAt: "2025-04-12T11:00:00Z",
    statusHistory: [
      { status: "draft",    actorId: "u-2", actorName: "Sofía Ramírez", date: "2025-04-12T11:00:00Z" },
      { status: "review",   actorId: "u-2", actorName: "Sofía Ramírez", date: "2025-04-13T09:00:00Z" },
      { status: "approved", actorId: "u-6", actorName: "Nova Tech",     date: "2025-04-13T14:00:00Z" },
    ],
  },
  {
    id: "p-3", campaignId: "c-1", brandId: "b-1", brandProfileId: "bp-3",
    networkCode: "x",
    content: "Nueva versión disponible. Modo oscuro + 3x más rápido. ¿Ya la descargaste? #NovaTech #AppUpdate",
    status: "review", createdBy: "u-5", createdAt: "2025-04-14T10:00:00Z",
    statusHistory: [
      { status: "draft",  actorId: "u-5", actorName: "Mateo Sánchez", date: "2025-04-14T10:00:00Z" },
      { status: "review", actorId: "u-2", actorName: "Sofía Ramírez", date: "2025-04-14T15:00:00Z" },
    ],
  },
  {
    id: "p-4", campaignId: "c-1", brandId: "b-1", brandProfileId: "bp-1",
    networkCode: "instagram",
    content: "Conoce al equipo detrás de la App v2.0. 6 meses de trabajo, 1 resultado increíble. ❤️",
    status: "rejected",
    rejectionReason: "El copy no refleja el tono profesional de la marca. Por favor revisar el manual de comunicación.",
    createdBy: "u-4", createdAt: "2025-04-11T09:00:00Z",
    statusHistory: [
      { status: "draft",    actorId: "u-4", actorName: "Valentina Cruz", date: "2025-04-11T09:00:00Z" },
      { status: "review",   actorId: "u-2", actorName: "Sofía Ramírez",  date: "2025-04-11T12:00:00Z" },
      { status: "rejected", actorId: "u-6", actorName: "Nova Tech",      date: "2025-04-12T09:00:00Z",
        notes: "El copy no refleja el tono profesional de la marca." },
    ],
  },
  {
    id: "p-5", campaignId: "c-2", brandId: "b-2", brandProfileId: "bp-4",
    networkCode: "instagram",
    content: "☀️ Este verano, deja que el sabor te lleve lejos. Nuestro menú de temporada ya está aquí. Reserva tu mesa y disfruta los sabores más frescos de la temporada.",
    status: "published", publishedAt: "2025-05-05T12:00:00Z",
    createdBy: "u-4", createdAt: "2025-05-03T10:00:00Z",
    statusHistory: [
      { status: "draft",     actorId: "u-4", actorName: "Valentina Cruz",  date: "2025-05-03T10:00:00Z" },
      { status: "review",    actorId: "u-3", actorName: "Diego Flores",    date: "2025-05-03T14:00:00Z" },
      { status: "approved",  actorId: "u-7", actorName: "Cocina Gourmet",  date: "2025-05-04T10:00:00Z" },
      { status: "scheduled", actorId: "u-3", actorName: "Diego Flores",    date: "2025-05-04T11:00:00Z" },
      { status: "published", actorId: "u-3", actorName: "Diego Flores",    date: "2025-05-05T12:00:00Z" },
    ],
  },
  {
    id: "p-6", campaignId: "c-3", brandId: "b-3", brandProfileId: "bp-7",
    networkCode: "instagram",
    content: "Día 1 del Reto 30 Días Fit 💪 ¿Listo para transformar tu cuerpo? Únete a miles de personas que ya comenzaron. Link en bio para registrarte GRATIS.",
    status: "scheduled", scheduledAt: "2025-06-01T07:00:00Z",
    createdBy: "u-5", createdAt: "2025-05-28T09:00:00Z",
    statusHistory: [
      { status: "draft",     actorId: "u-5", actorName: "Mateo Sánchez",  date: "2025-05-28T09:00:00Z" },
      { status: "review",    actorId: "u-2", actorName: "Sofía Ramírez",  date: "2025-05-28T14:00:00Z" },
      { status: "approved",  actorId: "u-8", actorName: "FitLife Studio", date: "2025-05-29T10:00:00Z" },
      { status: "scheduled", actorId: "u-2", actorName: "Sofía Ramírez",  date: "2025-05-29T11:00:00Z" },
    ],
  },
  {
    id: "p-7", campaignId: "c-3", brandId: "b-3", brandProfileId: "bp-8",
    networkCode: "tiktok",
    content: "¡El reto que todos esperaban! 30 días, 30 ejercicios, 1 resultado. Síguenos y activa las notificaciones 🔔",
    status: "draft", createdBy: "u-5", createdAt: "2025-05-29T10:00:00Z",
    statusHistory: [
      { status: "draft", actorId: "u-5", actorName: "Mateo Sánchez", date: "2025-05-29T10:00:00Z" },
    ],
  },
  {
    id: "p-8", campaignId: "c-2", brandId: "b-2", brandProfileId: "bp-5",
    networkCode: "tiktok",
    content: "Chef Ramón te muestra su receta secreta de verano 🌿 ¡No te la puedes perder! #CocinaGourmet #RecetaSecreta #VeranoDeSabores",
    status: "review", createdBy: "u-4", createdAt: "2025-05-15T11:00:00Z",
    statusHistory: [
      { status: "draft",  actorId: "u-4", actorName: "Valentina Cruz", date: "2025-05-15T11:00:00Z" },
      { status: "review", actorId: "u-3", actorName: "Diego Flores",   date: "2025-05-15T16:00:00Z" },
    ],
  },
];

/* Publicaciones pendientes de aprobación del cliente */
export const PENDING_APPROVALS: Post[] = POSTS.filter(p => p.status === "review");

/* ══════════════════════════════════════════
   MÉTRICAS
   impressions añadido (~1.5× reach, simulado).
   ══════════════════════════════════════════ */

export const POST_METRICS: PostMetrics[] = [
  { postId: "p-1", likes: 1243, comments: 87,  shares: 156, reach: 18400, impressions: 27600, recordedAt: "2025-04-12T06:00:00Z" },
  { postId: "p-2", likes: 312,  comments: 45,  shares: 78,  reach: 4800,  impressions: 7200,  recordedAt: "2025-04-15T06:00:00Z" },
  { postId: "p-5", likes: 2876, comments: 134, shares: 320, reach: 41200, impressions: 61800, recordedAt: "2025-05-07T06:00:00Z" },
  { postId: "p-6", likes: 890,  comments: 67,  shares: 234, reach: 15600, impressions: 23400, recordedAt: "2025-06-02T06:00:00Z" },
];

/* ══════════════════════════════════════════
   SCORES DIGITALES
   ══════════════════════════════════════════ */

export const DIGITAL_SCORES: DigitalScore[] = [
  { brandId: "b-1", period: "2025-04", consistency: 78, engagement: 72, frequency: 85, total: 77.6, calculatedAt: "2025-05-01T00:00:00Z" },
  { brandId: "b-1", period: "2025-03", consistency: 65, engagement: 68, frequency: 72, total: 68.6, calculatedAt: "2025-04-01T00:00:00Z" },
  { brandId: "b-1", period: "2025-02", consistency: 60, engagement: 55, frequency: 64, total: 59.2, calculatedAt: "2025-03-01T00:00:00Z" },
  { brandId: "b-2", period: "2025-05", consistency: 88, engagement: 91, frequency: 95, total: 91.2, calculatedAt: "2025-06-01T00:00:00Z" },
  { brandId: "b-2", period: "2025-04", consistency: 80, engagement: 85, frequency: 88, total: 84.7, calculatedAt: "2025-05-01T00:00:00Z" },
  { brandId: "b-3", period: "2025-05", consistency: 70, engagement: 82, frequency: 78, total: 77.6, calculatedAt: "2025-06-01T00:00:00Z" },
];

/* ══════════════════════════════════════════
   AUDITORÍA
   ══════════════════════════════════════════ */

export const AUDIT_LOG: AuditEntry[] = [
  { id: 1, table: "posts",          action: "INSERT", recordId: "p-1",     actorId: "u-4",    actorName: "Valentina Cruz",       after: { status: "draft" },                                            createdAt: "2025-04-08T14:00:00Z" },
  { id: 2, table: "posts",          action: "UPDATE", recordId: "p-1",     actorId: "u-2",    actorName: "Sofía Ramírez",        before: { status: "draft" },    after: { status: "review" },           createdAt: "2025-04-08T16:30:00Z" },
  { id: 3, table: "posts",          action: "UPDATE", recordId: "p-1",     actorId: "u-6",    actorName: "Nova Tech",            before: { status: "review" },   after: { status: "approved" },         createdAt: "2025-04-09T10:00:00Z" },
  { id: 4, table: "brands",         action: "INSERT", recordId: "b-1",     actorId: "u-6",    actorName: "Nova Tech",            after: { name: "Nova Tech" },                                          createdAt: "2025-02-16T09:00:00Z" },
  { id: 5, table: "campaigns",      action: "INSERT", recordId: "c-1",     actorId: "u-2",    actorName: "Sofía Ramírez",        after: { name: "Lanzamiento App v2.0" },                               createdAt: "2025-03-28T11:00:00Z" },
  { id: 6, table: "users",          action: "INSERT", recordId: "u-4",     actorId: "u-1",    actorName: "Administrador Sistema",after: { name: "Valentina Cruz", role: "designer" },                  createdAt: "2025-02-01T10:00:00Z" },
  { id: 7, table: "posts",          action: "UPDATE", recordId: "p-4",     actorId: "u-6",    actorName: "Nova Tech",            before: { status: "review" },   after: { status: "rejected" },         createdAt: "2025-04-12T09:00:00Z" },
  { id: 8, table: "digital_scores", action: "INSERT", recordId: "score-1", actorId: "system", actorName: "Sistema (cron)",       after: { total: 77.6, period: "2025-04" },                             createdAt: "2025-05-01T00:00:00Z" },
];

/* ══════════════════════════════════════════
   REPORTES
   generatedByName resuelto para display en tabla.
   ══════════════════════════════════════════ */

export const REPORTS: Report[] = [
  {
    id: "r-1", brandId: "b-1", campaignId: "c-1", type: "pdf",
    generatedAt: "2025-05-15T10:00:00Z",
    generatedBy: "u-6", generatedByName: "Nova Tech",
    url: "/mock/report-novatech-abril.pdf",
  },
  {
    id: "r-2", brandId: "b-2", campaignId: "c-2", type: "csv",
    generatedAt: "2025-05-20T14:00:00Z",
    generatedBy: "u-7", generatedByName: "Cocina Gourmet MX",
    url: "/mock/report-gourmet-mayo.csv",
  },
];

/* ══════════════════════════════════════════
   INVITACIONES A CAMPAÑAS
   Mutable durante la sesión via InvitationsContext.
   Datos iniciales: algunos ejemplos para cada demo.
   ══════════════════════════════════════════ */

export const CAMPAIGN_INVITATIONS_INITIAL: CampaignInvitation[] = [
  // Cliente u-8 (FitLife) invitó a Sofía (u-2) y Diego (u-3) para c-3
  // Sofía ya aceptó, Diego quedó "occupied"
  {
    id: "inv-1", campaignId: "c-3", fromUserId: "u-8", toUserId: "u-2",
    role: "community_manager", status: "accepted",
    createdAt: "2025-05-20T10:00:00Z", respondedAt: "2025-05-20T14:00:00Z",
  },
  {
    id: "inv-2", campaignId: "c-3", fromUserId: "u-8", toUserId: "u-3",
    role: "community_manager", status: "occupied",
    createdAt: "2025-05-20T10:00:00Z", respondedAt: null,
  },
  // CM Sofía (u-2) invitó a Valentina (u-4) y Mateo (u-5) como diseñadores en c-3
  {
    id: "inv-3", campaignId: "c-3", fromUserId: "u-2", toUserId: "u-5",
    role: "designer", status: "accepted",
    createdAt: "2025-05-21T09:00:00Z", respondedAt: "2025-05-21T11:00:00Z",
  },
  // Pendiente para la demo: Diego (u-3) tiene una invitación pendiente de u-7
  {
    id: "inv-4", campaignId: "c-2", fromUserId: "u-7", toUserId: "u-3",
    role: "community_manager", status: "accepted",
    createdAt: "2025-04-28T09:00:00Z", respondedAt: "2025-04-28T15:00:00Z",
  },
  // Valentina (u-4) tiene una invitación pendiente como diseñadora en c-2
  {
    id: "inv-5", campaignId: "c-2", fromUserId: "u-3", toUserId: "u-4",
    role: "designer", status: "accepted",
    createdAt: "2025-04-29T10:00:00Z", respondedAt: "2025-04-29T12:00:00Z",
  },
  // Ejemplo de invitación PENDIENTE: Valentina (u-4) recibe invitación de Diego para nueva campaña ficticia
  {
    id: "inv-6", campaignId: "c-1", fromUserId: "u-2", toUserId: "u-4",
    role: "designer", status: "accepted",
    createdAt: "2025-03-29T08:00:00Z", respondedAt: "2025-03-29T09:00:00Z",
  },
  {
    id: "inv-7", campaignId: "c-1", fromUserId: "u-2", toUserId: "u-5",
    role: "designer", status: "accepted",
    createdAt: "2025-03-29T08:00:00Z", respondedAt: "2025-03-29T10:00:00Z",
  },
  {
    id: "inv-8", campaignId: "c-1", fromUserId: "u-6", toUserId: "u-2",
    role: "community_manager", status: "accepted",
    createdAt: "2025-03-27T10:00:00Z", respondedAt: "2025-03-27T14:00:00Z",
  },
];

/* ══════════════════════════════════════════
   HELPERS — accesos rápidos sin lógica
   ══════════════════════════════════════════ */

export const getBrandById       = (id: string) => BRANDS.find(b => b.id === id);
export const getBrandByOwner    = (ownerId: string) => BRANDS.find(b => b.ownerId === ownerId);
export const getCampaignById    = (id: string) => CAMPAIGNS.find(c => c.id === id);
export const getUserById        = (id: string) => USERS.find(u => u.id === id);
export const getPostsByBrand    = (brandId: string) => POSTS.filter(p => p.brandId === brandId);
export const getPostsByCampaign = (campaignId: string) => POSTS.filter(p => p.campaignId === campaignId);
export const getScoreByBrand    = (brandId: string) => DIGITAL_SCORES.filter(s => s.brandId === brandId).sort((a,b) => b.period.localeCompare(a.period));
export const getMetricsByPost   = (postId: string) => POST_METRICS.find(m => m.postId === postId);

/* Helpers para resolver IDs de catálogos estáticos (Campaign.categories,
   Brand.categories — estos siguen siendo string[] de IDs porque no son
   campos de usuario que el back resuelva en cada respuesta) */
export const getCategoryName    = (id: string) => CATEGORIES.find(c => c.id === id)?.name ?? id;
export const getSpecialtyName   = (id: string) => SPECIALTIES.find(s => s.id === id)?.name ?? id;
export const getNetworkName     = (code: string) => SOCIAL_NETWORKS.find(n => n.code === code)?.name ?? code;
