export type PageId =
  | 'dashboard'
  | 'tasks'
  | 'vendors'
  | 'guests'
  | 'budget'
  | 'timeline'
  | 'sop';

export type AppLanguage = 'id' | 'en';
export type ScheduleOption = 'OPSI_A_1000' | 'OPSI_B_1200';
export type VenueOption = 'THERA_DESAGHA' | 'PLATARAN_BANDUNG';

export interface WeddingConfig {
  language: AppLanguage;
  groomName: string;
  brideName: string;
  weddingDate: string; // YYYY-MM-DD
  selectedScheduleOption: ScheduleOption;
  selectedVenueOption: VenueOption;
  totalBudgetCap: number;
}

export type TaskOwnerType = 'COUPLE' | 'WO_TEAM';

export type MilestoneBucket =
  | '12+'
  | '9-11'
  | '6-8'
  | '3-5'
  | '1-2'
  | 'WEDDING_WEEK';

export interface TaskItem {
  id: string;
  stepNumber?: number;
  title: string;
  ownerType: TaskOwnerType;
  divisionOrPhase: string;
  milestoneBucket: MilestoneBucket;
  isCompleted: boolean;
}

export type VendorStatus = 'Booked' | 'In Progress' | 'Inquiry';

export interface VendorItem {
  id: string;
  category: string;
  vendorName: string;
  status: VendorStatus;
  contractValue: number;
  dpPaid: number;
  picRole: string;
  notes: string;
}

export type GuestSide = 'Mempelai Pria' | 'Mempelai Wanita' | 'Keluarga';
export type InvitationTier = 'GEREJA_ONLY' | 'GEREJA_AND_RESEPSI';
export type RsvpStatus = 'Invited' | 'Responded' | 'Attending' | 'Declined';

export interface GuestEntry {
  id: string;
  fullName: string;
  groupSide: GuestSide;
  invitationTier: InvitationTier;
  paxCount: number;
  rsvpStatus: RsvpStatus;
  notes?: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  iconKey:
    | 'venue'
    | 'catering'
    | 'mealbox'
    | 'decor'
    | 'photo'
    | 'attire'
    | 'wo'
    | 'liturgy'
    | 'music'
    | 'buffer';
  allocatedAmount: number;
  paidAmount: number;
  notes: string;
  venueMode: 'ALL' | 'THERA_ONLY' | 'PLATARAN_ONLY';
}

export interface PaymentTerm {
  id: string;
  termName: string;
  timelineLabel: string;
  targetAmount: number;
  isPaid: boolean;
  description: string;
}

export interface HiddenCostItem {
  id: string;
  title: string;
  estimatedNote: string;
  isVerified: boolean;
  extraPaid: number;
}

export interface RundownSession {
  id: string;
  timeRange: string;
  phase: 'Persiapan' | 'Pemberkatan' | 'Transit' | 'Resepsi';
  title: string;
  location: string;
  pic: string;
  notes: string;
}

export interface WOCrewMember {
  id: string;
  roleTitle: string;
  division: 'Project Manager' | 'Divisi Gereja Katedral' | 'Divisi Resepsi Intimate';
  assignedPerson: string;
  responsibilities: string[];
}

export interface ShotListGroup {
  id: string;
  order: number;
  groupName: string;
  estimatedMinutes: number;
  isCompleted: boolean;
}

export interface SOPChecklistItem {
  id: string;
  protocolId: string;
  label: string;
  isChecked: boolean;
}

export interface SOPProtocol {
  id: string;
  title: string;
  category: string;
  summary: string;
  actionNotes: string[];
}

export type QuickNoteCategory = 'idea' | 'reminder' | 'vendor_question';

export interface QuickNote {
  id: string;
  content: string;
  category: QuickNoteCategory;
  createdAt: string;
  isPinned?: boolean;
  isEdited?: boolean;
}

export interface AppState {
  version: number;
  config: WeddingConfig;
  tasks: TaskItem[];
  vendors: VendorItem[];
  guests: GuestEntry[];
  budgetCategories: BudgetCategory[];
  paymentTerms: PaymentTerm[];
  hiddenCosts: HiddenCostItem[];
  shotList: ShotListGroup[];
  sopChecks: SOPChecklistItem[];
  quickNotes: QuickNote[];
}
