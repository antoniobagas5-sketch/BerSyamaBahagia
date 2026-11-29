import { AppLanguage, PageId } from '../types';

export const PAGE_TITLES_I18N: Record<AppLanguage, Record<PageId, string>> = {
  id: {
    dashboard: 'Ringkasan Persiapan',
    tasks: 'Daftar Tugas',
    vendors: 'Pusat Vendor',
    guests: 'Daftar Tamu & Undangan',
    budget: 'Anggaran & Arus Kas',
    timeline: 'Linimasa & Rundown',
    sop: 'SOP Tim WO (8 Personel)',
  },
  en: {
    dashboard: 'Planning Overview',
    tasks: 'Task Checklist',
    vendors: 'Vendor Hub',
    guests: 'Guests & Invitations',
    budget: 'Budget & Cashflow',
    timeline: 'Timeline & Rundown',
    sop: 'WO Team SOP (8 Crew)',
  },
};

export const NAV_LABELS_I18N: Record<AppLanguage, Record<PageId, string>> = {
  id: {
    dashboard: 'Ringkasan',
    tasks: 'Daftar Tugas',
    vendors: 'Vendor',
    guests: 'Daftar Tamu',
    budget: 'Anggaran',
    timeline: 'Linimasa & Rundown',
    sop: 'SOP Tim WO',
  },
  en: {
    dashboard: 'Dashboard',
    tasks: 'Tasks',
    vendors: 'Vendors',
    guests: 'Guests',
    budget: 'Budget',
    timeline: 'Timeline',
    sop: 'WO Team SOP',
  },
};

export const MILESTONE_LABELS_I18N: Record<
  AppLanguage,
  Record<string, { label: string; subtitle: string }>
> = {
  id: {
    '12+': { label: '12+ Bln', subtitle: 'Fondasi & Lokasi' },
    '9-11': { label: '9–11 Bln', subtitle: 'Kanonik & Vendor' },
    '6-8': { label: '6–8 Bln', subtitle: 'Kurasi & Liturgi' },
    '3-5': { label: '3–5 Bln', subtitle: 'Undangan & Sipil' },
    '1-2': { label: '1–2 Bln', subtitle: 'Fitting & TM' },
    WEDDING_WEEK: { label: 'Pekan H', subtitle: 'Gladi & Hari-H' },
  },
  en: {
    '12+': { label: '12+ Mos', subtitle: 'Date & Venue' },
    '9-11': { label: '9–11 Mos', subtitle: 'Canonical & Vendors' },
    '6-8': { label: '6–8 Mos', subtitle: 'Guests & Liturgy' },
    '3-5': { label: '3–5 Mos', subtitle: 'Invites & Civil' },
    '1-2': { label: '1–2 Mos', subtitle: 'Fitting & TM' },
    WEDDING_WEEK: { label: 'Wedding Wk', subtitle: 'Rehearsal & D-Day' },
  },
};

export const TASK_EN_MAP: Record<string, { title: string; divisionOrPhase: string }> = {
  'c-1': {
    title: 'Set 2028 wedding date & choose ceremony schedule (Option A 10:00 / Option B 12:00 WIB)',
    divisionOrPhase: 'Phase 1: Date & Venue Selection (18–12 Mos Out)',
  },
  'c-2': {
    title: 'Survey & lock Marriage Sacrament schedule at St. Peter Cathedral Bandung Secretariat',
    divisionOrPhase: 'Phase 1: Date & Venue Selection (18–12 Mos Out)',
  },
  'c-3': {
    title: 'Finalize reception venue comparison (Thera by Desagha vs Plataran Bandung) & pay Deposit 1',
    divisionOrPhase: 'Phase 1: Date & Venue Selection (18–12 Mos Out)',
  },
  'c-4': {
    title: 'Appoint Project Manager & WO Team (8 crew) to oversee vendor contracts and IDR 100M cashflow',
    divisionOrPhase: 'Phase 1: Date & Venue Selection (18–12 Mos Out)',
  },
  'c-5': {
    title: 'Register bride & groom for Bandung Diocese Marriage Preparation Course (KPP)',
    divisionOrPhase: 'Phase 2: Sacrament & Cathedral/Civil Docs (12–6 Mos Out)',
  },
  'c-6': {
    title: 'Complete canonical files (Baptism Certificate < 6 mos, Confirmation, ID, Family Card) for canonical inquiry',
    divisionOrPhase: 'Phase 2: Sacrament & Cathedral/Civil Docs (12–6 Mos Out)',
  },
  'c-7': {
    title: 'Lock priority vendors: Photo & Video, Church/Reception Decor, and Attire & MUA',
    divisionOrPhase: 'Phase 2: Sacrament & Cathedral/Civil Docs (12–6 Mos Out)',
  },
  'c-8': {
    title: 'Coordinate Cathedral liturgy officers (Priest, Lector, Cantor, Choir) & draft mass booklet',
    divisionOrPhase: 'Phase 2: Sacrament & Cathedral/Civil Docs (12–6 Mos Out)',
  },
  'c-9': {
    title: 'Strictly curate guest list: max 350 pax Ceremony Only & 100 pax Intimate Reception',
    divisionOrPhase: 'Phase 3: 350+100 Guest Curation & Details (6–3 Mos Out)',
  },
  'c-10': {
    title: 'Conduct reception catering food tasting (100 pax) & sample 350 church meal boxes',
    divisionOrPhase: 'Phase 3: 350+100 Guest Curation & Details (6–3 Mos Out)',
  },
  'c-11': {
    title: 'Process Civil Registry (Disdukcapil) paperwork & confirm 3 consecutive weeks of church banns',
    divisionOrPhase: 'Phase 3: 350+100 Guest Curation & Details (6–3 Mos Out)',
  },
  'c-12': {
    title: 'Finalize 12 Cathedral altar photo groups order & book family shuttle Hiace/Elf',
    divisionOrPhase: 'Phase 3: 350+100 Guest Curation & Details (6–3 Mos Out)',
  },
  'c-13': {
    title: 'Send split invitations with polite wording (350 pax Ceremony Only vs 100 pax Intimate)',
    divisionOrPhase: 'Phase 4: Invitations, Fitting & Technical Meeting (3–1 Mos Out)',
  },
  'c-14': {
    title: 'Complete bridal/groom attire fittings, parent outfits, and makeup trial session (test MUA)',
    divisionOrPhase: 'Phase 4: Invitations, Fitting & Technical Meeting (3–1 Mos Out)',
  },
  'c-15': {
    title: 'Hold joint Technical Meeting (TM) with all vendors, venue team, and 8 WO crew members',
    divisionOrPhase: 'Phase 4: Invitations, Fitting & Technical Meeting (3–1 Mos Out)',
  },
  'c-16': {
    title: 'Close final RSVP (confirm 350 church boxes & 100 reception seats) + complete final vendor payments',
    divisionOrPhase: 'Phase 4: Invitations, Fitting & Technical Meeting (3–1 Mos Out)',
  },
  'c-17': {
    title: 'Attend Cathedral rehearsal with officiating Priest & Church Division WO Team',
    divisionOrPhase: 'Phase 5: Physical & Mental Readiness (7 Days Out to D-Day)',
  },
  'c-18': {
    title: 'Hand over emergency kit, angpao padlocks & favors to WO Team and rest well before D-Day',
    divisionOrPhase: 'Phase 5: Physical & Mental Readiness (7 Days Out to D-Day)',
  },
  'wo-t1': {
    title: 'Compile master Wedding Bible containing vendor contacts, rundown & floorplans',
    divisionOrPhase: 'Division 1: Project Manager',
  },
  'wo-t2': {
    title: 'Verify hidden costs across vendors (corkage fee, 15–20 crew meals, power, rehearsal fees)',
    divisionOrPhase: 'Division 1: Project Manager',
  },
  'wo-t3': {
    title: 'Coordinate Cathedral decor loading permit & setup schedule (latest H-1 night)',
    divisionOrPhase: 'Division 2: Church & Liturgy (350 Boxes)',
  },
  'wo-t4': {
    title: 'Prepare SOP stations for distributing 350 meal boxes & favors in Cathedral side courtyard',
    divisionOrPhase: 'Division 2: Church & Liturgy (350 Boxes)',
  },
  'wo-t5': {
    title: 'Measure acoustic/stage power load & inspect Plan B indoor backup capacity for rain',
    divisionOrPhase: 'Division 3: Reception & Venue (100 Pax)',
  },
  'wo-t6': {
    title: 'Confirm availability of 20 clear umbrellas & VIP transit holding room readiness',
    divisionOrPhase: 'Division 3: Reception & Venue (100 Pax)',
  },
  'wo-t7': {
    title: 'Finalize 100 VIP reception check-in list & separate RSVP links (350 vs 100)',
    divisionOrPhase: 'Division 4: Guest Management & Protocol',
  },
  'wo-t8': {
    title: 'Brief core family on 12 altar photo group sequence & angpao box padlock key handover',
    divisionOrPhase: 'Division 4: Guest Management & Protocol',
  },
};

export const VENDOR_EN_MAP: Record<string, { category: string; vendorName: string; picRole: string; notes: string }> = {
  'v-1': {
    category: 'Reception Venue',
    vendorName: 'Thera by Desagha (Primary Option)',
    picRole: 'Project Manager & Reception PIC',
    notes: 'Semi-outdoor venue rental for 100 pax; comparison toggle available for Plataran Bandung.',
  },
  'v-2': {
    category: 'Catering 100 Pax',
    vendorName: 'Intimate Catering Bandung',
    picRole: 'Reception Venue & Catering PIC',
    notes: '100 pax @ IDR 260,000; scheduled food tasting & external corkage fee confirmation.',
  },
  'v-3': {
    category: '350 Meal Boxes',
    vendorName: 'Artisan Meal Box & Church Favors',
    picRole: '350 Meal Box Distribution PIC',
    notes: '350 pax @ IDR 32,000 (warm snack/meal box + polite church souvenir).',
  },
  'v-4': {
    category: 'Photo & Video',
    vendorName: 'Lensa Bandung Documentation',
    picRole: 'Church Photo Stage Manager',
    notes: 'Full coverage: Cathedral blessing (12 groups in 35 mins) + intimate reception.',
  },
  'v-5': {
    category: 'Florals & Decor',
    vendorName: 'Atelier Flora & Space',
    picRole: 'Venue & Decor PIC',
    notes: 'Cathedral altar floral arrangements + minimalist luxury decor for 100 pax reception.',
  },
  'v-6': {
    category: 'Attire & MUA',
    vendorName: 'Bridal Attire & Makeup Studio',
    picRole: 'Bride & Groom Runner',
    notes: 'Ceremony gown/suit, reception touch-up, and mothers makeup.',
  },
  'v-7': {
    category: 'Cathedral Liturgy',
    vendorName: 'St. Peter Cathedral Secretariat & Choir',
    picRole: 'Cathedral Liturgy PIC',
    notes: 'Sacrament administration, stipend, organist & blessing choir.',
  },
  'v-8': {
    category: 'MC & Music',
    vendorName: 'Intimate Acoustic & Bilingual MC',
    picRole: 'MC & Entertainment Stage Manager',
    notes: 'Warm bilingual MC + acoustic trio + limited print/digital invitations.',
  },
  'v-9': {
    category: 'WO Team',
    vendorName: 'berSyamaBahagia WO Team (8 Crew)',
    picRole: 'Project Manager (Leader)',
    notes: '1 PM, 4 Cathedral Church Division, 3 Intimate Reception Division + Bandung SOP.',
  },
};

export const BUDGET_EN_MAP: Record<string, { name: string; notes: string }> = {
  'b-1': {
    name: 'Thera by Desagha Venue Rental',
    notes: 'Semi-outdoor & backup indoor rental for 100 pax (20.0%)',
  },
  'b-2': {
    name: 'Reception Catering (100 Pax)',
    notes: '100 pax @ IDR 260,000 (26.0%)',
  },
  'b-1b': {
    name: 'Plataran Venue & Dining Package',
    notes: 'Bundled venue & 100 pax dining package at Plataran Bandung (46.0%)',
  },
  'b-3': {
    name: 'Church Meal Box & Favors',
    notes: '350 pax @ IDR 32,000 (Cathedral Meal Box + Favors) (11.2%)',
  },
  'b-4': {
    name: 'Decorations (Reception & Church)',
    notes: 'Cathedral altar & intimate reception styling (9.5%)',
  },
  'b-5': {
    name: 'Documentation (Photo & Video)',
    notes: 'Full-day Cathedral through reception coverage (9.5%)',
  },
  'b-6': {
    name: 'Attire & Makeup (MUA)',
    notes: 'Ceremony/reception attire & bridal/parent MUA (9.0%)',
  },
  'b-7': {
    name: 'Wedding Organizer (8 Crew)',
    notes: '1 PM + 4 Church Crew + 3 Reception Crew (8.0%)',
  },
  'b-8': {
    name: 'Cathedral Admin & Liturgy',
    notes: 'Church registration, stipend, choir & mass booklets (4.0%)',
  },
  'b-9': {
    name: 'Entertainment, MC & Invitations',
    notes: 'Intimate MC, acoustic band & digital/print invites (2.0%)',
  },
  'b-10': {
    name: 'Contingency Buffer',
    notes: 'Emergency reserve & field logistics buffer (0.8%)',
  },
};

export const PAYMENT_TERM_EN_MAP: Record<string, { termName: string; timelineLabel: string; description: string }> = {
  'pt-1': {
    termName: 'Term 1 (Booking Deposit)',
    timelineLabel: '18–12 Months Out',
    description: 'Lock reception venue date, St. Peter Cathedral slot, WO & Documentation.',
  },
  'pt-2': {
    termName: 'Term 2 (Vendor Lock-In)',
    timelineLabel: '10–8 Months Out',
    description: 'Deposit for 100 pax catering, Church/Reception decor, and Attire & MUA.',
  },
  'pt-3': {
    termName: 'Term 3 (Mid Progress)',
    timelineLabel: '6–4 Months Out',
    description: 'Installment for catering, 350 church meal boxes, and Cathedral liturgy.',
  },
  'pt-4': {
    termName: 'Term 4 (Pre-Production)',
    timelineLabel: '2 Months Out',
    description: 'Initial settlement for favors, invitations, MC/music, and family shuttle.',
  },
  'pt-5': {
    termName: 'Term 5 (Final Settlement)',
    timelineLabel: '14 Days Out',
    description: '100% vendor settlement and contingency buffer readiness before D-Day.',
  },
};

export const HIDDEN_COST_EN_MAP: Record<string, { title: string; estimatedNote: string }> = {
  'hc-1': {
    title: 'External Catering Corkage Fee',
    estimatedNote: 'Written confirmation from Thera by Desagha if bringing external catering.',
  },
  'hc-2': {
    title: 'Crew Meals (15–20 Crew @ IDR 25,000)',
    estimatedNote: 'Estimated IDR 375,000 – 500,000 for WO, photo, decor & driver lunch boxes.',
  },
  'hc-3': {
    title: 'Cathedral Rehearsal & Cleaning Fee',
    estimatedNote: 'Confirm cleaning and altar electricity usage are covered in Cathedral admin.',
  },
  'hc-4': {
    title: 'Extra Venue Power / Generator',
    estimatedNote: 'Verify complimentary wattage capacity for acoustic sound system & lighting.',
  },
};

export const RUNDOWN_EN_MAP: Record<string, { phase: string; title: string; location: string; pic: string; notes: string }> = {
  'a-1': {
    phase: 'Preparation',
    title: 'Makeup, Dressing & Morning Prep Photos',
    location: 'Residence / Hotel near Jl. Merdeka',
    pic: 'Couple Runner & MUA',
    notes: 'Couple & family breakfast must finish before 07:30 WIB. Hand emergency kit to Runner.',
  },
  'a-2': {
    phase: 'Preparation',
    title: 'Departure & Arrival at Bandung Cathedral',
    location: 'St. Peter Cathedral Church (Jl. Merdeka)',
    pic: 'PM & Church Division (4 Crew)',
    notes: 'Couple & core family arrive at 09:20 WIB. Witnesses & parents sign pre-mass forms.',
  },
  'a-3': {
    phase: 'Ceremony',
    title: 'Marriage Sacrament & Blessing Mass (350 Pax)',
    location: 'Main Altar of St. Peter Cathedral',
    pic: 'Cathedral Liturgy PIC',
    notes: '350-guest seating organized cleanly (front rows reserved for 100 core guests).',
  },
  'a-4': {
    phase: 'Ceremony',
    title: 'Official Altar Photo Session (12 Groups, Max 35 Mins)',
    location: 'St. Peter Cathedral Altar',
    pic: 'Church Photo Stage Manager',
    notes: 'Strict 2.5 mins/group for 12 family groups. Non-family guests guided to meal box stations.',
  },
  'a-5': {
    phase: 'Ceremony',
    title: 'Distribution of 350 Meal Boxes & Church Favors',
    location: 'Cathedral Side Courtyard',
    pic: '350 Box Distribution PIC',
    notes: 'Organized across 2 stations. Ceremony-only guests (350 pax) warmly bid farewell.',
  },
  'a-6': {
    phase: 'Transit',
    title: 'Transit to North Bandung & Touch-Up',
    location: 'Route Merdeka – Setiabudi – Thera by Desagha',
    pic: 'Project Manager & Reception Div.',
    notes: 'Core family travels via Hiace/Elf shuttle. Couple refreshes/touches up in Thera VIP room.',
  },
  'a-7': {
    phase: 'Reception',
    title: 'Intimate Reception & Fellowship (100 Pax)',
    location: 'Thera by Desagha, North Bandung',
    pic: 'Reception Div. (3 Crew) & MC',
    notes: 'Recommended for Thera by Desagha: warm afternoon light and intimate garden ambiance.',
  },
  'b-1': {
    phase: 'Preparation',
    title: 'Relaxed Morning Makeup, Attire & Prep Photos',
    location: 'Hotel in Dago / Diponegoro Area',
    pic: 'Couple Runner & MUA',
    notes: 'Provides extra morning rest time for the couple and parents.',
  },
  'b-2': {
    phase: 'Preparation',
    title: 'Departure & Early Check-In at Cathedral',
    location: 'St. Peter Cathedral Bandung',
    pic: 'PM & Church Division (4 Crew)',
    notes: 'Coordinate family parking along Jl. Merdeka / Jl. Jawa before midday peak.',
  },
  'b-3': {
    phase: 'Ceremony',
    title: 'Marriage Sacrament & Blessing Mass (350 Pax)',
    location: 'Main Altar of St. Peter Cathedral',
    pic: 'Cathedral Liturgy PIC',
    notes: 'Ensure 350 meal boxes arrive at Cathedral courtyard storage by 12:45 WIB.',
  },
  'b-4': {
    phase: 'Ceremony',
    title: 'Official Altar Photo Session (12 Groups, Max 35 Mins)',
    location: 'St. Peter Cathedral Altar',
    pic: 'Church Photo Stage Manager',
    notes: 'Follow 12-group photo sequence strictly so altar clears by 13:50 WIB.',
  },
  'b-5': {
    phase: 'Ceremony',
    title: 'Distribution of 350 Meal Boxes & Church Favors',
    location: 'Bandung Cathedral Courtyard',
    pic: '350 Box Distribution PIC',
    notes: 'Swift distribution so 350 guests receive warm meal boxes after midday ceremony.',
  },
  'b-6': {
    phase: 'Transit',
    title: 'Short Transfer to Diponegoro & Reception Setup',
    location: 'Plataran Bandung (Jl. Diponegoro)',
    pic: 'Project Manager & Reception Div.',
    notes: 'Short ~10 min drive from Cathedral. Crew confirms VIP tables & 100-guest check-in list.',
  },
  'b-7': {
    phase: 'Reception',
    title: 'Intimate Afternoon-to-Dusk Reception (100 Pax)',
    location: 'Plataran Bandung',
    pic: 'Reception Div. (3 Crew) & MC',
    notes: 'Recommended for Plataran Bandung: elegant late-afternoon to dusk dining for 100 guests.',
  },
};

export const WO_CREW_EN_MAP: Record<string, { roleTitle: string; division: string; assignedPerson: string; responsibilities: string[] }> = {
  'wo-1': {
    roleTitle: 'Project Manager (Leader)',
    division: 'Project Manager',
    assignedPerson: 'Lead WO Coordinator',
    responsibilities: [
      'Holds master time command across locations (Cathedral to Reception Venue).',
      'Coordinates directly with couple, parents, Priest, and Thera / Plataran management.',
      'Triggers Bad Weather Plan B if rain starts before 12:30 WIB.',
    ],
  },
  'wo-2': {
    roleTitle: 'Cathedral Liturgy & Altar PIC',
    division: 'Cathedral Church Division',
    assignedPerson: 'Church Crew 1',
    responsibilities: [
      'Verifies wedding rings, mass booklets, candles, and marriage witnesses 30 mins pre-mass.',
      'Directs processional entrance and front-row seating for core family.',
    ],
  },
  'wo-3': {
    roleTitle: '350-Guest Photo Stage Manager',
    division: 'Cathedral Church Division',
    assignedPerson: 'Church Crew 2',
    responsibilities: [
      'Calls out 12 altar photo groups sequentially using printed roster & discreet mic.',
      'Maintains strict 35-minute limit (averaging 2.5 mins per group).',
    ],
  },
  'wo-4': {
    roleTitle: 'Couple & Core Family Runner',
    division: 'Cathedral Church Division',
    assignedPerson: 'Church Crew 3',
    responsibilities: [
      'Carries bridal emergency kit (medicine, tissues, safety pins, bandages, water) all day.',
      'Escorts couple during transfer from Cathedral to reception shuttle.',
    ],
  },
  'wo-5': {
    roleTitle: '350 Meal Box + Favor Distribution PIC',
    division: 'Cathedral Church Division',
    assignedPerson: 'Church Crew 4',
    responsibilities: [
      'Receives and counts 350 meal boxes + 350 favors upon arrival at Cathedral courtyard.',
      'Manages 2 fast distribution stations and handles surplus boxes per family protocol.',
    ],
  },
  'wo-6': {
    roleTitle: 'Venue, Decor & 100-Pax Catering PIC',
    division: 'Intimate Reception Division',
    assignedPerson: 'Reception Crew 1',
    responsibilities: [
      'Checks 100-guest table layout, sound system power, and banquet readiness.',
      'Coordinates with Thera / Plataran manager regarding extra power & crew meals.',
    ],
  },
  'wo-7': {
    roleTitle: 'MC & Entertainment Stage Manager',
    division: 'Intimate Reception Division',
    assignedPerson: 'Reception Crew 2',
    responsibilities: [
      'Cues grand entrance music, parent welcome speeches, and intimate toast moments.',
      'Keeps reception flow warm, intimate, and precisely on schedule.',
    ],
  },
  'wo-8': {
    roleTitle: 'VIP Check-In & Angpao Security PIC',
    division: 'Intimate Reception Division',
    assignedPerson: 'Reception Crew 3',
    responsibilities: [
      'Verifies 100 confirmed reception guests so seating and portions stay exact.',
      'Guards padlocked angpao box until formal handover with family representative.',
    ],
  },
};

export const SHOT_LIST_EN_MAP: Record<string, string> = {
  'sl-1': 'Bride & Groom (Couple Portrait at Altar)',
  'sl-2': 'Couple + Both Sets of Parents',
  'sl-3': 'Couple + Groom Parents & Siblings',
  'sl-4': 'Couple + Bride Parents & Siblings',
  'sl-5': 'Couple + Officiating Priest & Marriage Witnesses',
  'sl-6': 'Core Family & Grandparents (Both Sides)',
  'sl-7': 'Uncles, Aunts & Cousins (Groom Side)',
  'sl-8': 'Uncles, Aunts & Cousins (Bride Side)',
  'sl-9': 'Groomsmen & Bridesmaids',
  'sl-10': 'Liturgy Officers, Lectors, Cantors & Choir',
  'sl-11': 'Close Friends & Colleagues',
  'sl-12': 'Closing Extended Family Group on Altar Steps',
};

export const SOP_EN_MAP: Record<string, { title: string; category: string; summary: string; actionNotes: string[] }> = {
  'sop-weather': {
    title: 'Bad Weather Plan B (North Bandung Semi-Outdoor)',
    category: 'Venue Mitigation',
    summary: 'Specifically for Thera by Desagha garden/semi-outdoor areas prone to afternoon Bandung rain.',
    actionNotes: [
      'Confirm indoor backup space comfortably seats all 100 intimate guests.',
      'Prepare transparent sarnafil canopy vendor option if primary decor is in open garden.',
      'Stock at least 20 clear umbrellas to escort guests from drop-off to reception hall.',
    ],
  },
  'sop-traffic': {
    title: 'Cathedral Parking & Setiabudi–Ledeng Traffic Plan',
    category: 'Transport & Traffic',
    summary: 'Mitigates weekend congestion from Jl. Merdeka toward North Bandung or Jl. Diponegoro.',
    actionNotes: [
      'Direct Cathedral guest parking to Jl. Merdeka & Jl. Jawa pockets with parking marshals.',
      'Use shared Hiace/Elf shuttle for core family from Cathedral to Thera by Desagha.',
      'Embed drop-off pins and alternate routes in digital invitations 3 days prior.',
    ],
  },
  'sop-invitation': {
    title: 'Polite Split-Invitation Etiquette (350 vs 100 Pax)',
    category: 'Guest Protocol',
    summary: 'Preserves goodwill among relatives and prevents over-capacity at the Intimate Reception.',
    actionNotes: [
      'Use warm, polite wording explaining reception capacity limits on Church-Only invites.',
      'Separate invite links / physical cards for Ceremony Only vs Ceremony + Reception.',
      'Reception check-in desk strictly enforces the confirmed 100-pax guest roster.',
    ],
  },
  'sop-angpao': {
    title: 'Angpao Box Security & Meal Box Surplus Protocol',
    category: 'Logistics Security',
    summary: 'Ensures gift accountability and full utilization of all 350 Cathedral meal boxes.',
    actionNotes: [
      'Angpao padlock key must be held exclusively by a core family representative.',
      'Execute brief signed handover of angpao box immediately after reception closes.',
      'Allocate surplus Cathedral meal boxes to vendor crew/drivers or local charity/security.',
    ],
  },
  'sop-emergency': {
    title: 'Bridal Emergency Kit & Crew Meal Readiness',
    category: 'Field Readiness',
    summary: 'Maintains couple comfort and vendor stamina throughout the full-day schedule.',
    actionNotes: [
      'Distribute 15–20 crew meals during lunch window prior to venue transfer.',
      'Stock emergency kit: safety pins, sewing kit, pain/stomach meds, wet wipes, plasters.',
      'Keep small water bottles with straws in Cathedral holding room and behind main stage.',
    ],
  },
};

export const SOP_CHECK_EN_MAP: Record<string, string> = {
  'sc-1': 'Confirm Thera backup indoor room capacity (100 pax)',
  'sc-2': 'Book standby transparent sarnafil canopy H-7 if rain is forecast',
  'sc-3': 'Prepare 20 clear umbrellas in WO lead vehicle',
  'sc-4': 'Coordinate Cathedral parking pockets (Jl. Merdeka & Jl. Jawa)',
  'sc-5': 'Confirm Hiace/Elf shuttle fleet for core family to Setiabudi/Diponegoro',
  'sc-6': 'Separate 350 Church-Only & 100 Intimate Reception rosters at check-in desk',
  'sc-7': 'Hand angpao padlock key to designated core family representative',
  'sc-8': 'Establish distribution plan for surplus Cathedral meal boxes (crew/charity)',
  'sc-9': 'Verify bridal emergency kit & distribute 15–20 vendor crew meals',
};

export const QUICK_NOTE_EN_MAP: Record<string, string> = {
  'qn-1': 'Ask Thera by Desagha about maximum decor loading hours & evening acoustic sound limits.',
  'qn-2': 'Compare eco-friendly church favor samples (Bandung artisan coffee sachets or mini scented candles).',
  'qn-3': 'Remind both sets of parents about family studio portrait scheduling before invitation printing.',
};
