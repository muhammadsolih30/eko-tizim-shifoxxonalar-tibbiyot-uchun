export interface DatabaseEntityGroup {
  id: string;
  title: string;
  entities: {
    name: string;
    pk: string;
    fk: string[];
    keyFields: string;
    deletePolicy: 'Soft delete + Audit' | 'Immutable (O‘chirilmaydi)' | 'Soft delete';
  }[];
}

export const AUDIT_AND_SECURITY = {
  audit: {
    code: '20',
    title: 'Audit va Logging',
    actions: [
      'Login',
      'Logout',
      'Failed login',
      'Password reset',
      'Role change',
      'Permission change',
      'Organization creation',
      'License approval',
      'Medical record access',
      'Medical record update',
      'Prescription creation',
      'Prescription verification',
      'Inventory adjustment',
      'Sale',
      'Refund',
      'Payment',
      'Payout',
      'User suspension',
      'Data export',
    ],
    fields: [
      'Actor',
      'Action',
      'Resource type',
      'Resource ID',
      'Organization ID',
      'Timestamp',
      'IP',
      'Device',
      'Before',
      'After',
      'Reason',
    ],
    immutabilityRule: 'Audit logni oddiy admin tomonidan o‘chirib bo‘lmaydi (append-only).',
  },
  security: {
    code: '21',
    title: 'Xavfsizlik Arxitekturasi',
    controls: [
      'Secure authentication',
      'JWT yoki xavfsiz session management',
      'Refresh token rotation',
      'Password hashing',
      'Rate limiting',
      'Brute-force protection',
      'MFA',
      'Role-based access control',
      'Organization-level access control',
      'Input validation',
      'SQL injection protection',
      'XSS protection',
      'CSRF protection',
      'Secure file upload',
      'Malware scanning',
      'API throttling',
      'Encryption in transit',
      'Encryption at rest',
      'Secret management',
      'Backup',
      'Disaster recovery',
      'Security audit',
      'Session revocation',
    ],
    apiRules: [
      'Tibbiy ma’lumotlar oddiy public API orqali qaytarilmaydi.',
      'Har bir API endpoint permission va tenant scope tekshiradi.',
    ],
  },
};

export const DATABASE_ARCHITECTURE = {
  code: '22',
  title: 'Ma’lumotlar Bazasi Arxitekturasi (52 ta Asosiy Entity)',
  schemaSpecs: [
    'Fieldlar',
    'Data type',
    'Primary key',
    'Foreign key',
    'Index',
    'Unique constraint',
    'Nullable',
    'Default value',
    'Relationship',
  ],
  policies: [
    'Database migrationlar (versioned migrations) yaratiladi.',
    'Soft delete va hard delete siyosati entity turiga qarab belgilanadi.',
    'Moliyaviy va tibbiy tarix oddiy delete bilan hech qachon yo‘qotilmaydi.',
  ],
  groups: [
    {
      id: 'core',
      title: 'Foydalanuvchi, Rollar va Multi-Tenancy (8)',
      entities: [
        { name: 'User', pk: 'id (UUID)', fk: [], keyFields: 'email, phone, password_hash, mfa_enabled, status', deletePolicy: 'Soft delete' },
        { name: 'UserProfile', pk: 'id (UUID)', fk: ['user_id'], keyFields: 'full_name, dob, gender, avatar_file_id, lang', deletePolicy: 'Soft delete' },
        { name: 'Organization', pk: 'id (UUID)', fk: ['owner_id'], keyFields: 'type, name, license_no, verified_at, status', deletePolicy: 'Soft delete + Audit' },
        { name: 'OrganizationMember', pk: 'id (UUID)', fk: ['organization_id', 'user_id', 'role_id'], keyFields: 'branch_id, status, joined_at', deletePolicy: 'Soft delete + Audit' },
        { name: 'OrganizationRole', pk: 'id (UUID)', fk: ['organization_id'], keyFields: 'name, scope, is_system_role', deletePolicy: 'Soft delete' },
        { name: 'Permission', pk: 'id (UUID)', fk: [], keyFields: 'resource, action, abac_condition', deletePolicy: 'Soft delete' },
        { name: 'Patient', pk: 'id (UUID)', fk: ['user_id'], keyFields: 'pinfl_hash, blood_type, emergency_contact', deletePolicy: 'Soft delete + Audit' },
        { name: 'Doctor', pk: 'id (UUID)', fk: ['user_id'], keyFields: 'specialty, experience_years, license_no, rating', deletePolicy: 'Soft delete + Audit' },
      ],
    },
    {
      id: 'hospital',
      title: 'Shifoxona, Diagnostika va Qabul (11)',
      entities: [
        { name: 'Hospital', pk: 'id (UUID)', fk: ['organization_id'], keyFields: 'ownership_type, license_doc_id, rating', deletePolicy: 'Soft delete + Audit' },
        { name: 'HospitalBranch', pk: 'id (UUID)', fk: ['hospital_id', 'organization_id'], keyFields: 'address, lat, lng, working_hours, phone', deletePolicy: 'Soft delete' },
        { name: 'HospitalDepartment', pk: 'id (UUID)', fk: ['branch_id', 'head_doctor_id'], keyFields: 'name, daily_limit, room_count', deletePolicy: 'Soft delete' },
        { name: 'Laboratory', pk: 'id (UUID)', fk: ['organization_id', 'branch_id'], keyFields: 'accreditation_no, home_sampling_enabled', deletePolicy: 'Soft delete' },
        { name: 'Service', pk: 'id (UUID)', fk: ['organization_id', 'department_id'], keyFields: 'name, price, duration_min, is_online, prep_note', deletePolicy: 'Soft delete' },
        { name: 'Appointment', pk: 'id (UUID)', fk: ['organization_id', 'branch_id', 'patient_id', 'doctor_id', 'service_id'], keyFields: 'slot_start, slot_end, status, payment_id', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Queue', pk: 'id (UUID)', fk: ['appointment_id', 'branch_id', 'doctor_id'], keyFields: 'ticket_no, position, est_wait_min, status', deletePolicy: 'Soft delete' },
        { name: 'Consultation', pk: 'id (UUID)', fk: ['appointment_id', 'doctor_id', 'patient_id'], keyFields: 'channel, consent_signed, summary, fee, status', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'LabOrder', pk: 'id (UUID)', fk: ['organization_id', 'patient_id', 'doctor_id', 'laboratory_id'], keyFields: 'sample_type, home_visit, status', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'LabResult', pk: 'id (UUID)', fk: ['lab_order_id', 'verified_by_id'], keyFields: 'result_file_id, reference_range, status, verified_at', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'MedicalDocument', pk: 'id (UUID)', fk: ['patient_id', 'organization_id', 'uploaded_by_id'], keyFields: 'doc_type, storage_key, checksum, visibility', deletePolicy: 'Immutable (O‘chirilmaydi)' },
      ],
    },
    {
      id: 'clinical',
      title: 'Elektron Tibbiy Karta va Retseptlar (5)',
      entities: [
        { name: 'MedicalRecord', pk: 'id (UUID)', fk: ['patient_id', 'organization_id', 'author_id'], keyFields: 'version, prev_version_id, change_reason, access_scope', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Diagnosis', pk: 'id (UUID)', fk: ['medical_record_id', 'doctor_id'], keyFields: 'icd10_code, description, diagnosed_at, is_chronic', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Prescription', pk: 'id (UUID)', fk: ['patient_id', 'doctor_id', 'organization_id'], keyFields: 'expires_at, status, qr_signature, verified_by', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'PrescriptionItem', pk: 'id (UUID)', fk: ['prescription_id', 'medicine_id'], keyFields: 'dosage, quantity_prescribed, quantity_dispensed', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Review', pk: 'id (UUID)', fk: ['author_user_id', 'target_id', 'appointment_id'], keyFields: 'target_type, rating, comment, moderation_status', deletePolicy: 'Soft delete + Audit' },
      ],
    },
    {
      id: 'pharmacy',
      title: 'Dorixona, Dori Katalogi va Partiyali Ombor (15)',
      entities: [
        { name: 'Pharmacy', pk: 'id (UUID)', fk: ['organization_id'], keyFields: 'license_no, delivery_enabled, pickup_enabled', deletePolicy: 'Soft delete + Audit' },
        { name: 'PharmacyBranch', pk: 'id (UUID)', fk: ['pharmacy_id', 'organization_id'], keyFields: 'address, lat, lng, working_hours', deletePolicy: 'Soft delete' },
        { name: 'Medicine', pk: 'id (UUID)', fk: ['category_id', 'manufacturer_id'], keyFields: 'inn_name, active_ingredient, atc_code, rx_required, version', deletePolicy: 'Soft delete + Audit' },
        { name: 'MedicineCategory', pk: 'id (UUID)', fk: ['parent_id'], keyFields: 'name_uz, name_ru, name_en, slug', deletePolicy: 'Soft delete' },
        { name: 'Manufacturer', pk: 'id (UUID)', fk: [], keyFields: 'name, country, certification_code', deletePolicy: 'Soft delete' },
        { name: 'PharmacyProduct', pk: 'id (UUID)', fk: ['pharmacy_id', 'medicine_id'], keyFields: 'sku, barcode, sale_price, is_active', deletePolicy: 'Soft delete' },
        { name: 'Inventory', pk: 'id (UUID)', fk: ['branch_id', 'pharmacy_product_id'], keyFields: 'total_qty, reserved_qty, available_qty, min_threshold', deletePolicy: 'Soft delete' },
        { name: 'InventoryBatch', pk: 'id (UUID)', fk: ['inventory_id', 'supplier_id'], keyFields: 'batch_no, expiry_date, cost_price, qty_remaining, quarantine', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'StockMovement', pk: 'id (UUID)', fk: ['batch_id', 'actor_id'], keyFields: 'movement_type, delta_qty, ref_type, ref_id, created_at', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'StockReservation', pk: 'id (UUID)', fk: ['batch_id', 'order_id'], keyFields: 'qty_reserved, expires_at, status', deletePolicy: 'Soft delete' },
        { name: 'Supplier', pk: 'id (UUID)', fk: ['organization_id'], keyFields: 'company_name, tax_id, contact_phone', deletePolicy: 'Soft delete' },
        { name: 'PurchaseOrder', pk: 'id (UUID)', fk: ['organization_id', 'branch_id', 'supplier_id'], keyFields: 'po_number, total_cost, status', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'PurchaseOrderItem', pk: 'id (UUID)', fk: ['purchase_order_id', 'pharmacy_product_id'], keyFields: 'qty_ordered, qty_received, unit_cost', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Sale', pk: 'id (UUID)', fk: ['organization_id', 'branch_id', 'cashier_id'], keyFields: 'sale_number, total_amount, tax, discount, receipt_no', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'SaleItem', pk: 'id (UUID)', fk: ['sale_id', 'batch_id'], keyFields: 'qty, unit_price, subtotal', deletePolicy: 'Immutable (O‘chirilmaydi)' },
      ],
    },
    {
      id: 'ordersFinance',
      title: 'Buyurtmalar, Moliya, Obuna va Audit (13)',
      entities: [
        { name: 'Order', pk: 'id (UUID)', fk: ['patient_id', 'pharmacy_id', 'branch_id', 'courier_id'], keyFields: 'status, delivery_mode, prescription_id, total_amount', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'OrderItem', pk: 'id (UUID)', fk: ['order_id', 'pharmacy_product_id', 'batch_id'], keyFields: 'qty, unit_price, subtotal', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Payment', pk: 'id (UUID)', fk: ['user_id', 'organization_id', 'order_id'], keyFields: 'amount, currency, provider, idempotency_key, status', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Refund', pk: 'id (UUID)', fk: ['payment_id', 'approved_by_id'], keyFields: 'amount, reason, status, refunded_at', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Payout', pk: 'id (UUID)', fk: ['organization_id', 'doctor_id'], keyFields: 'net_amount, commission_deducted, status, settled_at', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'SubscriptionPlan', pk: 'id (UUID)', fk: [], keyFields: 'name, price, billing_period, limits_json, commission_pct', deletePolicy: 'Soft delete' },
        { name: 'Subscription', pk: 'id (UUID)', fk: ['organization_id', 'plan_id'], keyFields: 'trial_ends_at, current_period_end, status', deletePolicy: 'Soft delete + Audit' },
        { name: 'Commission', pk: 'id (UUID)', fk: ['organization_id', 'payment_id'], keyFields: 'rate_pct, calculated_amount, ledger_tx_id', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Expense', pk: 'id (UUID)', fk: ['organization_id', 'branch_id'], keyFields: 'category, amount, incurred_at, recorded_by_id', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'FinancialTransaction', pk: 'id (UUID)', fk: ['organization_id', 'branch_id', 'operator_id'], keyFields: 'tx_type, amount, currency, method, reason, order_id', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'Notification', pk: 'id (UUID)', fk: ['user_id', 'organization_id'], keyFields: 'channel, type, payload_json, retry_count, status', deletePolicy: 'Soft delete' },
        { name: 'AuditLog', pk: 'id (UUID)', fk: ['actor_id', 'organization_id'], keyFields: 'action, resource_type, resource_id, before_json, after_json, ip', deletePolicy: 'Immutable (O‘chirilmaydi)' },
        { name: 'SupportTicket', pk: 'id (UUID)', fk: ['user_id', 'organization_id'], keyFields: 'category, priority, sla_deadline, status, escalation_level', deletePolicy: 'Soft delete + Audit' },
      ],
    },
  ] satisfies DatabaseEntityGroup[],
};

export const BACKEND_ARCHITECTURE = {
  code: '23',
  title: 'Backend Arxitekturasi — Modular Monolith',
  strategy:
    'Backend modular monolith sifatida boshlanadi. Mikroservislarga faqat haqiqiy yuklama va tashkiliy ehtiyoj paydo bo‘lganda ajratiladi.',
  controllerRule: 'Business logic controller ichiga yozilmaydi — faqat Service va Domain qatlamlarida bajariladi.',
  modules: [
    'Auth Module',
    'Users Module',
    'Organizations Module',
    'Permissions Module',
    'Hospitals Module',
    'Pharmacies Module',
    'Doctors Module',
    'Appointments Module',
    'Medical Records Module',
    'Medicines Module',
    'Inventory Module',
    'Orders Module',
    'Payments Module',
    'Consultations Module',
    'Laboratories Module',
    'Notifications Module',
    'Reviews Module',
    'Analytics Module',
    'Audit Module',
    'Support Module',
    'Admin Module',
  ],
  moduleLayers: [
    'Controller',
    'Service',
    'Repository',
    'DTO',
    'Validation',
    'Entity yoki schema',
    'Permission',
    'Tests',
  ],
};

export const API_DESIGN = {
  code: '24',
  title: 'API Design va Standartlar',
  architecture: 'Versioned REST API (`/api/v1/...`) + OpenAPI / Swagger hujjatlashtirish',
  perEndpointSpec: [
    'Method',
    'URL',
    'Request body',
    'Response',
    'Validation',
    'Authentication',
    'Permission',
    'Error cases',
    'Status code',
  ],
  standards: [
    'API versioning (/api/v1)',
    'Standartlashtirilgan Pagination, Filtering, Sorting va Search',
    'Barcha xatoliklar tushunarli va standart JSON formatda qaytariladi',
    'OpenAPI/Swagger orqali avtomatik hujjatlashtirish',
  ],
  endpointGroups: [
    { group: 'Auth', sample: 'POST /api/v1/auth/login, /refresh, /mfa/verify' },
    { group: 'Users', sample: 'GET/PATCH /api/v1/users/me' },
    { group: 'Organizations', sample: 'POST/GET /api/v1/organizations, /members, /roles' },
    { group: 'Hospitals', sample: 'GET/PATCH /api/v1/hospitals/:id/branches, /departments, /beds' },
    { group: 'Pharmacies', sample: 'GET/PATCH /api/v1/pharmacies/:id/branches, /shifts' },
    { group: 'Doctors', sample: 'GET /api/v1/doctors, /:id/schedule, /:id/earnings' },
    { group: 'Appointments', sample: 'POST /api/v1/appointments, PATCH /:id/transition' },
    { group: 'Medicines', sample: 'GET /api/v1/medicines/search, /:id/analogs' },
    { group: 'Orders', sample: 'POST /api/v1/orders, PATCH /:id/status' },
    { group: 'Inventory', sample: 'POST /api/v1/inventory/batches, /movements, /transfers' },
    { group: 'Payments', sample: 'POST /api/v1/payments/init, /webhook, /refund' },
    { group: 'Medical records', sample: 'GET/POST /api/v1/medical-records (signed + audited)' },
    { group: 'Consultations', sample: 'POST /api/v1/consultations/:id/room, /complete' },
    { group: 'Laboratory', sample: 'POST /api/v1/lab-orders, PATCH /:id/results/approve' },
    { group: 'Reviews', sample: 'POST /api/v1/reviews, PATCH /:id/moderate' },
    { group: 'Notifications', sample: 'GET /api/v1/notifications, PATCH /read' },
    { group: 'Analytics', sample: 'GET /api/v1/analytics/platform | hospital | pharmacy' },
    { group: 'Admin', sample: 'POST /api/v1/admin/organizations/:id/verify, /break-glass' },
  ],
};

export const FRONTEND_AND_STORAGE = {
  frontend: {
    code: '25',
    title: 'Frontend Arxitekturasi (6 ta Alohida Interfeys)',
    interfaces: [
      '1. Public website',
      '2. Patient dashboard',
      '3. Doctor dashboard',
      '4. Hospital dashboard',
      '5. Pharmacy dashboard',
      '6. Platform admin dashboard',
    ],
    designPrinciples: [
      'Clean UI',
      'Professional healthcare design',
      'Responsive',
      'Desktop-first admin dashboard',
      'Mobile-friendly patient experience',
      'Accessible',
      'Fast loading',
      'Consistent design system',
      'Reusable components',
      'Empty states',
      'Loading states',
      'Error states',
      'Skeleton loaders',
      'Confirmation dialogs',
      'Toast notifications',
    ],
    consistencyRule: 'Barcha dashboardlar yagona dizayn tizimidan foydalanadi va har biri foydalanuvchi roliga moslashtiriladi.',
  },
  fileStorage: {
    code: '26',
    title: 'File Storage (Xavfsiz Obyekt Saqlash)',
    fileTypes: [
      'Shifokor sertifikatlari',
      'Tashkilot litsenziyalari',
      'Tibbiy hujjatlar',
      'Laboratoriya natijalari',
      'Dori rasmlari',
      'Shifoxona rasmlari',
      'Profil rasmlari',
    ],
    securityControls: [
      'Private storage',
      'Signed URL',
      'Access control',
      'File size limit',
      'File type validation',
      'Virus scanning',
      'Upload audit',
    ],
    rule: 'Tibbiy fayllar hech qachon public URL orqali ochiq qilib qo‘yilmaydi.',
  },
};

export const TESTING_AND_DEVOPS = {
  testing: {
    code: '27',
    title: 'Testing Strategiyasi',
    unit: [
      'Business logic',
      'Validation',
      'Calculations (komissiya, soliq, foyda, qoldiq)',
      'Permission checks',
      'Status transitions',
    ],
    integration: [
      'Database',
      'Authentication',
      'Organization isolation',
      'Payment workflow',
      'Order workflow',
      'Appointment workflow',
      'Inventory workflow',
    ],
    e2eHospital: [
      '1. Bemor ro‘yxatdan o‘tadi.',
      '2. Shifoxona topadi.',
      '3. Shifokor tanlaydi.',
      '4. Qabulga yoziladi.',
      '5. To‘lov qiladi.',
      '6. Shifokor qabulni yakunlaydi.',
    ],
    e2ePharmacy: [
      '1. Dorixona ro‘yxatdan o‘tadi.',
      '2. Admin tasdiqlaydi.',
      '3. Dorixona mahsulot qo‘shadi.',
      '4. Omborga mahsulot kiritadi.',
      '5. Bemor dori buyurtma qiladi.',
      '6. Farmatsevt buyurtmani tayyorlaydi.',
      '7. Bemor to‘lov qiladi.',
      '8. Buyurtma beriladi.',
      '9. Ombor qoldig‘i kamayadi.',
      '10. Moliyaviy hisobot yangilanadi.',
    ],
    securityTests: [
      'Boshqa tashkilot ma’lumotlariga kirish (IDOR/Tenant bypass)',
      'Ruxsatsiz endpoint',
      'Role escalation',
      'Duplicate payment',
      'Duplicate order',
      'Inventory race condition',
      'Prescription misuse',
      'Unauthorized medical record access',
    ],
  },
  devops: {
    code: '28',
    title: 'DevOps va Production Deployment',
    items: [
      'Development',
      'Staging',
      'Production',
      'Environment variables',
      'Docker',
      'CI/CD',
      'Database migrations',
      'Backup',
      'Monitoring',
      'Error tracking',
      'Logging',
      'Health checks',
      'Uptime monitoring',
      'SSL',
      'Domain',
      'Rate limiting',
      'Database connection pooling',
    ],
    databaseRule:
      'Production uchun persistent storage bilan PostgreSQL relational database ishlatiladi. SQLite kabi lokal faylga bog‘langan database katta multi-tenant platforma uchun asosiy DB sifatida tanlanmaydi.',
    redisUses: ['Cache', 'Queue', 'Rate limiting', 'Temporary reservations', 'Distributed locks'],
  },
};

export const LEGAL_AI_AND_EXPANSION = {
  legal: {
    code: '29',
    title: 'O‘zbekiston Huquqiy va Tibbiy Talablari',
    areas: [
      'Shaxsiy ma’lumotlarni himoya qilish',
      'Tibbiy ma’lumotlarni qayta ishlash',
      'Tibbiy sir',
      'Elektron tibbiy hujjatlar',
      'Shifokor vakolati',
      'Dorixona litsenziyasi',
      'Dori vositalarini sotish',
      'Retseptli dorilar',
      'Online konsultatsiya',
      'Elektron to‘lovlar',
      'Soliq va moliyaviy hisobot',
      'Elektron hujjatlar',
      'Ma’lumotlarni saqlash va lokalizatsiya talablari',
    ],
    policyLayerNote:
      'Amaldagi qonunchilik rasmiy manbalardan tekshiriladi. Huquqiy talablar kod ichiga qattiq yozib qo‘yilmaydi — ular configuration va policy layer orqali boshqariladi, toki qonunchilik o‘zgarsa butun tizimni qayta yozishga to‘g‘ri kelmasin.',
  },
  aiModule: {
    code: '30',
    title: 'AI Yordamchi Moduli va Klinik Chegaralar',
    allowed: [
      'Tibbiy terminlarni oddiy tilda tushuntirish',
      'Dori yo‘riqnomasini tushuntirish',
      'Shifoxona va xizmatlarni topishda yordam berish',
      'Qabulga yozilishda yordam berish',
      'Tibbiy hujjatlarni umumlashtirish',
      'Shifokor uchun hujjat tayyorlashda yordam',
      'Dorixona uchun inventar analitikasi',
      'Admin uchun hisobotlarni tushuntirish',
    ],
    prohibited: [
      'Yakuniy tashxis qo‘yish',
      'Shifokor o‘rniga davolash qarori chiqarish',
      'Retseptni tasdiqlash',
      'Retseptli dori berishga ruxsat berish',
      'Shifokor tasdig‘isiz tibbiy hujjatni o‘zgartirish',
    ],
    citationRule: 'AI javoblari doimo manbalar va ishonchlilik darajasi bilan ko‘rsatilishi shart.',
  },
  additionalModules: {
    code: '31',
    title: 'Qo‘shimcha Kengaytirish Modullari',
    modules: [
      {
        name: 'Sug‘urta (Insurance)',
        items: ['Sug‘urta kompaniyalari', 'Sug‘urta polislari', 'Qamrab olinadigan xizmatlar', 'Sug‘urta orqali to‘lov', 'Claim', 'Claim status', 'Sug‘urta hisobotlari'],
      },
      {
        name: 'Corporate Healthcare',
        items: ['Korxonalar', 'Xodimlar', 'Korporativ tibbiy paketlar', 'Profilaktik tekshiruvlar', 'Korporativ shifokorlar', 'Korporativ to‘lovlar'],
      },
      {
        name: 'Home Healthcare',
        items: ['Uyga shifokor chaqirish', 'Uyga hamshira chaqirish', 'Uyda tahlil olish', 'Uyda muolaja', 'Xizmat ko‘rsatuvchi xodimlarni biriktirish'],
      },
      {
        name: 'Tibbiy Uskunalar',
        items: ['Uskunalar katalogi', 'Uskunalarni ijaraga olish', 'Uskunalarni sotib olish', 'Uskunalarni ta’mirlash', 'Uskunalar inventari'],
      },
      {
        name: 'Support Center',
        items: ['Bemor shikoyatlari', 'Tashkilot shikoyatlari', 'To‘lov muammolari', 'Buyurtma muammolari', 'Tibbiy xizmat bo‘yicha murojaatlar', 'Ticket management', 'SLA', 'Escalation'],
      },
    ],
  },
  scalability: {
    code: '33',
    title: 'Performance va Scalability',
    targets: [
      'Minglab tashkilotlar',
      'Yuz minglab foydalanuvchilar',
      'Millionlab mahsulotlar',
      'Katta miqdordagi buyurtmalar',
      'Katta tibbiy ma’lumotlar',
    ],
    practices: [
      'Database indexing',
      'Query optimization',
      'Caching',
      'Pagination',
      'Background jobs',
      'Queue processing',
      'Search indexing',
      'Image optimization',
      'CDN',
      'Horizontal scaling',
      'Monitoring',
    ],
  },
};

export const STATE_MACHINE_FLOWS = {
  appointment: {
    name: 'Appointment Lifecycle (Qabul)',
    states: ['pending', 'payment_pending', 'confirmed', 'checked_in', 'in_progress', 'completed', 'cancelled', 'no_show', 'rescheduled'],
    happyPath: ['pending', 'payment_pending', 'confirmed', 'checked_in', 'in_progress', 'completed'],
    transitions: [
      { from: 'pending', to: 'payment_pending', actor: 'Patient / System', condition: 'To‘lov talab qilinadigan xizmat', required: 'slot_reservation_id', notify: 'Bemor: To‘lov kutilmoqda', audit: 'APPOINTMENT_PAYMENT_INIT' },
      { from: 'payment_pending', to: 'confirmed', actor: 'Payment Webhook / Cashier', condition: 'To‘lov statusi === paid', required: 'payment_id, transaction_id', notify: 'Bemor va Shifokor: Qabul tasdiqlandi', audit: 'APPOINTMENT_CONFIRMED' },
      { from: 'confirmed', to: 'checked_in', actor: 'Hospital Receptionist', condition: 'Bemor klinikaga keldi', required: 'queue_ticket_no', notify: 'Shifokor: Bemor navbatda', audit: 'PATIENT_CHECKED_IN' },
      { from: 'checked_in', to: 'in_progress', actor: 'Doctor', condition: 'Shifokor qabulni boshladi', required: 'doctor_session', notify: 'Navbat ekrani yangilanadi', audit: 'CONSULTATION_STARTED' },
      { from: 'in_progress', to: 'completed', actor: 'Doctor', condition: 'Konsultatsiya yozuvi saqlandi', required: 'medical_record_id', notify: 'Bemor: Xulosa va baholash so‘rovi', audit: 'APPOINTMENT_COMPLETED' },
    ],
  },
  order: {
    name: 'Pharmacy Order Lifecycle (Dorixona buyurtmasi)',
    states: ['draft', 'pending', 'accepted', 'rejected', 'awaiting_prescription', 'prescription_verified', 'preparing', 'ready_for_pickup', 'awaiting_courier', 'out_for_delivery', 'delivered', 'completed', 'cancelled', 'refund_pending', 'refunded'],
    happyPath: ['draft', 'pending', 'accepted', 'awaiting_prescription', 'prescription_verified', 'preparing', 'awaiting_courier', 'out_for_delivery', 'delivered', 'completed'],
    transitions: [
      { from: 'pending', to: 'accepted', actor: 'Pharmacy Admin', condition: 'Filialda qoldiq mavjud', required: 'branch_id', notify: 'Bemor: Buyurtma qabul qilindi', audit: 'ORDER_ACCEPTED' },
      { from: 'accepted', to: 'prescription_verified', actor: 'Pharmacist', condition: 'Elektron retsept haqiqiy va muddati o‘tmagan', required: 'prescription_id, pharmacist_id', notify: 'Bemor: Retsept tasdiqlandi', audit: 'PRESCRIPTION_VERIFIED' },
      { from: 'prescription_verified', to: 'preparing', actor: 'Pharmacist', condition: 'Partiya (InventoryBatch) tanlandi', required: 'batch_ids, stock_reservation_id', notify: 'Ombor: Qoldiq rezerv qilindi', audit: 'ORDER_PREPARING' },
      { from: 'preparing', to: 'out_for_delivery', actor: 'Delivery Courier', condition: 'To‘lov === paid va kuryer olib ketdi', required: 'payment_id, courier_id', notify: 'Bemor: Kuryer yo‘lda', audit: 'ORDER_DISPATCHED' },
      { from: 'out_for_delivery', to: 'completed', actor: 'Courier / System', condition: 'Bemor tasdiqladi', required: 'delivery_proof', notify: 'Moliya: Transaction yakunlandi', audit: 'ORDER_COMPLETED' },
    ],
  },
  payment: {
    name: 'Payment Lifecycle (To‘lov)',
    states: ['pending', 'processing', 'paid', 'failed', 'cancelled', 'refund_pending', 'partially_refunded', 'refunded'],
    happyPath: ['pending', 'processing', 'paid'],
    transitions: [
      { from: 'pending', to: 'processing', actor: 'Payment Gateway', condition: 'Idempotency key tekshirildi', required: 'idempotency_key', notify: 'Ichki log', audit: 'PAYMENT_PROCESSING' },
      { from: 'processing', to: 'paid', actor: 'Verified Webhook', condition: 'Webhook imzosi to‘g‘ri', required: 'provider_tx_id', notify: 'Bemor va Tashkilot: To‘lov muvaffaqiyatli', audit: 'PAYMENT_PAID' },
      { from: 'paid', to: 'refund_pending', actor: 'Admin / Accountant', condition: 'Qaytarish arizasi tasdiqlandi', required: 'refund_reason', notify: 'Bemor: Qaytarish jarayonida', audit: 'REFUND_REQUESTED' },
      { from: 'refund_pending', to: 'refunded', actor: 'Payment Gateway', condition: 'Provider refund tasdiqlandi', required: 'refunded_at', notify: 'Bemor: Mablag‘ qaytarildi', audit: 'PAYMENT_REFUNDED' },
    ],
  },
  transitionRules: [
    'Kim o‘zgartirishi mumkin (Role & Tenant scope)',
    'Qaysi shartlar bajarilishi kerak (Business guards)',
    'Qaysi ma’lumotlar talab qilinadi (Required payload)',
    'Qanday notification yuboriladi (Event triggers)',
    'Qanday audit yoziladi (Before/After + Reason)',
    'Noto‘g‘ri status transitionlar backend tomonidan qat’iy rad etiladi.',
  ],
};

export const ROADMAP_AND_GOVERNANCE = {
  phases: [
    {
      phase: 'Phase 1 — Foundation',
      items: ['Architecture', 'Database design', 'Authentication', 'User roles', 'Organization management', 'Permission system', 'Admin panel', 'Audit log'],
    },
    {
      phase: 'Phase 2 — Hospital MVP',
      items: ['Hospital profile', 'Branches', 'Doctors', 'Services', 'Appointment booking', 'Patient dashboard', 'Hospital dashboard'],
    },
    {
      phase: 'Phase 3 — Pharmacy MVP',
      items: ['Pharmacy profile', 'Medicine catalog', 'Inventory', 'Stock movements', 'Orders', 'POS', 'Payments', 'Pharmacy dashboard'],
    },
    {
      phase: 'Phase 4 — Medical Services',
      items: ['Doctor consultation', 'Medical records', 'Laboratory', 'Diagnostics', 'Prescription', 'Medical documents'],
    },
    {
      phase: 'Phase 5 — Advanced Platform',
      items: ['Map', 'Geolocation', 'Delivery', 'Notifications', 'Analytics', 'Subscription', 'Commission', 'Insurance', 'AI assistant'],
    },
  ],
  phaseEndRule: 'Har bir bosqich tugagandan keyin test, review va deployment amalga oshiriladi.',
  aiWorkflow: {
    stage1Deliverables: [
      '1. To‘liq project architecture',
      '2. System architecture diagram',
      '3. Database ER diagram',
      '4. Barcha user roles (17 ta)',
      '5. Permission matrix (17 × 8)',
      '6. Barcha modullar ro‘yxati (21 ta)',
      '7. API structure',
      '8. Folder structure',
      '9. Development roadmap (5 faza)',
      '10. MVP scope',
    ],
    executionSteps: [
      'Birinchi bosqich: To‘liq tahlil, arxitektura va 10 ta asosiy loyiha hujjati',
      'Ikkinchi bosqich: Database schema va backend foundation yaratish',
      'Uchinchi bosqich: Authentication, roles va organization isolation tizimini yaratish',
      'To‘rtinchi bosqich: Hospital va pharmacy modullarini bosqichma-bosqich ishlab chiqish',
      'Beshinchi bosqich: Frontend dashboardlarni yaratish (6 interfeys)',
      'Oltinchi bosqich: Payment, notification, analytics va qo‘shimcha modullarni qo‘shish',
      'Yettinchi bosqich: Testing, security review va production deployment',
    ],
  },
  folderStructure: `healthcare-super-platform/
├── apps/
│   ├── web-public/                # 1. Public Website & Map
│   ├── web-patient/               # 2. Patient Dashboard & EMK
│   ├── web-doctor/                # 3. Doctor Clinical Cabinet
│   ├── web-hospital/              # 4. Hospital ERP
│   ├── web-pharmacy/              # 5. Pharmacy ERP & POS
│   ├── web-admin/                 # 6. Platform Super Admin
│   └── api-core/                  # Modular Monolith Backend
│       ├── src/modules/
│       │   ├── auth/              # Controller, Service, Repo, DTO, Guards, Tests
│       │   ├── users/
│       │   ├── organizations/     # Multi-tenancy & Tenant Guard
│       │   ├── permissions/       # RBAC + ABAC Policy Engine
│       │   ├── hospitals/
│       │   ├── pharmacies/
│       │   ├── doctors/
│       │   ├── appointments/      # State Machine & Slot Lock
│       │   ├── medical-records/   # Versioned EMK
│       │   ├── medicines/         # Catalog & Verified Drug Info
│       │   ├── inventory/         # InventoryBatch & Immutable StockMovement
│       │   ├── orders/            # 15-state Pharmacy Order Engine
│       │   ├── payments/          # Idempotent Gateway & Ledger
│       │   ├── consultations/     # Telemedicine Rooms & Consent
│       │   ├── laboratories/
│       │   ├── notifications/     # Redis Queue & Retry
│       │   ├── reviews/
│       │   ├── analytics/         # Materialized Views & Reporting
│       │   ├── audit/             # Append-only AuditLog
│       │   ├── support/
│       │   └── admin/             # Verification & Break-glass Access
│       └── prisma/migrations/     # Versioned PostgreSQL Migrations
├── packages/
│   ├── ui-design-system/          # Yagona Healthcare UI kutubxonasi
│   ├── shared-types/              # Strict TypeScript DTO & State Enums
│   └── policy-engine/             # O‘zbekiston huquqiy konfiguratsiya qatlami
└── infrastructure/
    ├── docker/                    # PostgreSQL, Redis, MinIO/S3, ClamAV
    └── ci-cd/                     # Automated Unit, Integration, E2E & Security Tests`,
  codingRules: [
    'TypeScript ishlatish',
    'Strict typing yoqilgan bo‘lishi',
    'Any type dan imkon qadar foydalanmaslik',
    'Business logicni controller ichiga yozmaslik',
    'Reusable components yaratish',
    'Reusable services yaratish',
    'DTO va validation ishlatish',
    'Error handling standart bo‘lishi',
    'Naming convention bir xil bo‘lishi',
    'Environment variables ishlatish',
    'Secrets GitHubga yuborilmasligi',
    'Database migrations ishlatish',
    'Code duplicationni kamaytirish',
    'Test yozish',
    'README va API documentation yaratish',
  ],
  techComparison: [
    {
      layer: 'Backend Arxitektura',
      options: 'Modular Monolith (TypeScript) vs Microservices (boshidan)',
      chosen: 'Modular Monolith (NestJS / Express TypeScript)',
      reason: '21 modul bitta tranzaksion bazada ACID izchilligi (ombor + to‘lov + audit) bilan tez va xavfsiz ishlaydi; yuklama oshganda modullar mustaqil servisga oson ajraladi.',
    },
    {
      layer: 'Asosiy Ma’lumotlar Bazasi',
      options: 'PostgreSQL vs SQLite vs NoSQL',
      chosen: 'PostgreSQL + Row/Query Tenant Isolation',
      reason: '52 ta bog‘langan entity, moliyaviy tranzaksiyalar, partiya qoldig‘i (locking), materialized views va ko‘p tashkilotli miqyos uchun SQLite yaroqsiz; PostgreSQL ACID va indekslarni kafolatlaydi.',
    },
    {
      layer: 'Kesh, Navbat va Lock',
      options: 'Redis vs In-memory Map',
      chosen: 'Redis (Clustered)',
      reason: 'Qabul slotini vaqtincha band qilish, ombor race-condition locklari, rate limiting va bildirishnoma navbati (retry) gorizontal scalingda ham ishonchli ishlaydi.',
    },
    {
      layer: 'Frontend Stack',
      options: 'React + TypeScript + Tailwind + Yagona Design System',
      chosen: 'React + Strict TypeScript + Shared UI Kit',
      reason: '6 ta interfeys (Public, Patient, Doctor, Hospital, Pharmacy, Admin) bir xil dizayn tizimi, komponentlar va qat’iy DTO tiplaridan foydalanadi.',
    },
  ],
  finalCommitments: [
    'Har bir rolni chuqur tahlil qilish (17 ta rol)',
    'Har bir tashkilotning ichki boshqaruvini hisobga olish',
    'Har bir buyurtma jarayonini batafsil loyihalash',
    'Har bir dori uchun ombor va partiya tizimini yaratish',
    'Har bir moliyaviy operatsiyani audit bilan hisobga olish',
    'Har bir tashkilot ma’lumotlarini qat’iy himoya qilish',
    'Har bir tibbiy ma’lumotni versiyalash va xavfsiz saqlash',
    'Har bir modulni kengaytirish imkonini yaratish',
    'Har bir workflow uchun unit, integration, E2E va security test yozish',
    'Har bir biznes jarayonni O‘zbekiston va xalqaro real hayotga moslashtirish',
  ],
};
