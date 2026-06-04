/* ════════════════════════════════════════════
   TIPOS GLOBALES — social-manager
   Un único archivo, todas las interfaces
   ════════════════════════════════════════════ */

/* ── Roles ── */
export type UserRole = "admin" | "community_manager" | "designer" | "client";

/* ── Redes sociales ── */
export type SocialNetworkCode =
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "facebook"
  | "x"
  | "youtube";

/* ── Estados de publicación ── */
export type PostStatus =
  | "draft"
  | "review"
  | "approved"
  | "rejected"
  | "scheduled"
  | "published";

/* ── Tipo de marca / cuenta de cliente ── */
export type BrandType = "brand" | "profile";
export type ClientAccountType = "personal" | "empresa";

/* ── Estado de invitación a campaña ── */
export type InvitationStatus = "pending" | "accepted" | "rejected" | "occupied";

/* ── Referencias resueltas ─────────────────────────────────────────────
   El back devuelve {id,name} en lugar de IDs sueltos para evitar N+1.
   Aplica a User.categories, User.specialties y CampaignTeamMemberDetail.
   ────────────────────────────────────────────────────────────────────── */
export interface CategoryRef {
  id: string;
  name: string;
}

export interface SpecialtyRef {
  id: string;
  name: string;
}

/* ══════════════════════════════════════════
   Entidades del sistema
   ══════════════════════════════════════════ */

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  accountType?: ClientAccountType; // solo aplica a role === "client"
  categories: CategoryRef[];    // objetos resueltos {id,name}, NO IDs sueltos
  specialties: SpecialtyRef[];  // objetos resueltos {id,name}, NO IDs sueltos
  createdAt: string;
  deletedAt?: string | null;
}

export interface Role {
  id: string;
  name: string;
  code: UserRole;
  privileges: string[];
}

export interface Privilege {
  code: string;
  name: string;
  module: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Specialty {
  id: string;
  name: string;
}

export interface SocialNetwork {
  id: string;
  name: string;
  code: SocialNetworkCode;
  engagementRateBase: number;
}

export interface Brand {
  id: string;
  name: string;
  type: BrandType;
  ownerId: string;
  logo?: string;
  categories: string[];
  networks: BrandProfile[];
  latestScore?: Pick<DigitalScore, "period" | "total"> | null;
  createdAt: string;
  deletedAt?: string | null;
}

export interface BrandProfile {
  id: string;
  brandId: string;
  networkCode: SocialNetworkCode;
  handle: string;
  followers: number;
}

export interface Campaign {
  id: string;
  brandId: string;
  name: string;
  objective: string;
  categories: string[];
  startDate: string;
  endDate: string;
  team: CampaignTeamMember[];
  postsCount: number;
  status: "active" | "paused" | "finished";
}

export interface CampaignTeamMember {
  userId: string;
  role: "community_manager" | "designer";
  name: string;
  avatar?: string;
}

/* Usado en GET /campaigns/:id/team — incluye datos completos del usuario */
export interface CampaignTeamMemberDetail extends CampaignTeamMember {
  email: string;
  categories: CategoryRef[];
  specialties: SpecialtyRef[];
}

export interface Post {
  id: string;
  campaignId: string | null;  // null si no pertenece a ninguna campaña
  brandId: string;
  brandProfileId: string;     // FK a brand_profiles (brand + red social)
  networkCode: SocialNetworkCode;
  content: string;
  mediaUrl?: string;
  status: PostStatus;
  scheduledAt?: string;
  publishedAt?: string;
  rejectionReason?: string;
  createdBy: string;
  createdAt: string;
  statusHistory: PostStatusEntry[];
}

export interface PostStatusEntry {
  status: PostStatus;
  actorId: string;
  actorName: string;
  date: string;
  notes?: string;
}

export interface PostMetrics {
  postId: string;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  impressions: number;  // campo simulado — faltaba en la interfaz original
  recordedAt: string;
}

export interface DigitalScore {
  brandId: string;
  period: string;
  consistency: number;
  engagement: number;
  frequency: number;
  total: number;
  calculatedAt: string;
}

export interface AuditEntry {
  id: number;
  table: string;
  action: "INSERT" | "UPDATE" | "DELETE";
  recordId: string;
  actorId: string;
  actorName: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  createdAt: string;
}

export interface Report {
  id: string;
  brandId: string;
  campaignId?: string;
  type: "csv" | "pdf";
  generatedAt: string;
  generatedBy: string;      // userId del generador
  generatedByName: string;  // nombre resuelto para display en tabla
  url: string;
}

export interface CampaignInvitation {
  id: string;
  campaignId: string;
  fromUserId: string;
  toUserId: string;
  role: "community_manager" | "designer";
  status: InvitationStatus;
  createdAt: string;
  respondedAt: string | null;
}

/* ══════════════════════════════════════════
   Tipos para formularios
   ══════════════════════════════════════════ */

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  accountType: ClientAccountType;
  categories: string[];
  networks: SocialNetworkCode[];
}

/* Red social a asociar al crear una marca. handle puede ir vacío y
   actualizarse después via PUT /brands/:id/profiles/:profileId */
export interface BrandNetworkInput {
  networkCode: SocialNetworkCode;
  handle: string;
  followers: number;
}

export interface BrandFormData {
  name: string;
  type: BrandType;
  categories: string[];
  networks: BrandNetworkInput[];
}

export interface PostFormData {
  content: string;
  networkCode: SocialNetworkCode;
  campaignId: string;
  mediaUrl?: string;
  /* scheduledAt removido: la programación es una acción separada
     (POST /posts/:id/schedule) y no parte del borrador inicial */
}

export interface CampaignFormData {
  name: string;
  objective: string;
  categories: string[];
  startDate: string;
  endDate: string;
}

/* Datos del formulario de crear/editar usuario (Admin) */
export interface UserFormData {
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  categories: string[];   // IDs — solo aplica a CM y Diseñador
  specialties: string[];  // IDs — solo aplica a CM y Diseñador
}

/* Datos del formulario de crear/editar red social (Admin catálogos) */
export interface SocialNetworkFormData {
  name: string;
  code: string;          // string libre al crear; inmutable al editar
  engagementRateBase: number;
}

/* ══════════════════════════════════════════
   Tipos de UI
   ══════════════════════════════════════════ */

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: UserRole[];
}

export interface StatCard {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "neutral";
}
