const STORAGE_KEY = "nepas_app_state_v1";
const SESSION_USER_KEY = "nepas_session_user_id";
const PENDING_2FA_KEY = "nepas_pending_2fa_v1";
const DEFAULT_SYNC_CONFIG = {
  mode: "auto",
  localApiUrl: "/api/state",
  firebase: {
    databaseUrl: "",
    path: "nepas-demo/state",
    authToken: ""
  },
  http: {
    readUrl: "",
    writeUrl: "",
    writeMethod: "POST",
    headers: {}
  }
};
const SHARED_KEYS = [
  "users",
  "sequence",
  "cases",
  "activity",
  "trainings",
  "trainingMaterials",
  "trainingSubmissions",
  "trainingUpdates",
  "staffReports",
  "archiveAccessRequests",
  "assignmentSubmissions",
  "notifications",
  "settings"
];
const SYNC_INTERVAL_MS = 3000;
const MAX_OTP_REQUESTS_PER_ATTEMPT = 4;
const REFERRAL_OFFICER_USERNAMES = ["caleb.barasa", "musa.lepose"];
const OPERATING_COUNTIES = [
  "Busia County",
  "Bungoma County",
  "Transnzoia County",
  "Kakamega County",
  "Nandi County",
  "Kisii County",
  "Migori County",
  "Kericho County",
  "Bomet County",
  "Nakuru County",
  "Muranga County",
  "Kiambu County",
  "Nairobi County",
  "Kajiado County",
  "Machakos County",
  "Kitui County",
  "Makueni County",
  "Taita Taveta County",
  "Kwale County",
  "Kilifi County"
];

const COUNTY_WARD_FALLBACK = {
  "Busia County": ["Busia Town", "Malaba", "Funyula", "Nambale"],
  "Bungoma County": ["Bungoma Town", "Kimilili", "Webuye", "Chwele"],
  "Transnzoia County": ["Kitale", "Kiminini", "Endebess", "Kwanza"],
  "Kakamega County": ["Kakamega Town", "Mumias", "Likuyani", "Butere"],
  "Nandi County": ["Kapsabet", "Nandi Hills", "Mosoriot", "Lessos"],
  "Kisii County": ["Kisii Town", "Suneka", "Ogembo", "Nyamache"],
  "Migori County": ["Migori Town", "Awendo", "Rongo", "Kehancha"],
  "Kericho County": ["Kericho Town", "Litein", "Ainamoi", "Kapsoit"],
  "Bomet County": ["Bomet Town", "Sotik", "Longisa", "Chepalungu"],
  "Nakuru County": ["Nakuru Town", "Naivasha", "Molo", "Njoro"],
  "Muranga County": ["Muranga Town", "Kangema", "Kenol", "Maragua"],
  "Kiambu County": ["Kiambu Town", "Ruiru", "Thika", "Kikuyu"],
  "Nairobi County": ["Westlands", "Kibera", "Embakasi", "Kasarani"],
  "Kajiado County": ["Kajiado Town", "Ngong", "Kitengela", "Ongata Rongai"],
  "Machakos County": ["Machakos Town", "Mlolongo", "Athi River", "Kangundo"],
  "Kitui County": ["Kitui Town", "Mwingi", "Mutomo", "Kibwezi Border"],
  "Makueni County": ["Wote", "Makindu", "Mtito Andei", "Sultan Hamud"],
  "Taita Taveta County": ["Voi", "Mwatate", "Taveta", "Wundanyi"],
  "Kwale County": ["Kwale Town", "Ukunda", "Lunga Lunga", "Kinango"],
  "Kilifi County": ["Kilifi Town", "Malindi", "Mariakani", "Kaloleni"]
};

const FACILITY_DIRECTORY = [
  { facility: "Kocholia Sub County Hospital", county: "Busia County", wards: ["Malaba Central", "Malaba North", "Ang'urai South"] },
  { facility: "Alupe Sub County Referral", county: "Busia County", wards: ["Ang'orom", "Chakol South", "Teso South"] },
  { facility: "Cheptais Sub County Hospital", county: "Bungoma County", wards: ["Cheptais", "Chesikaki", "Lwandanyi"] },
  { facility: "Bumula Sub County Hospital", county: "Bungoma County", wards: ["Bumula", "Khasoko", "Kabula"] },
  { facility: "Butere Sub County Hospital", county: "Kakamega County", wards: ["Marama Central", "Marama North", "Marama West"] },
  { facility: "Likuyani Sub County Hospital", county: "Kakamega County", wards: ["Likuyani", "Kongoni", "Nzoia"] },
  { facility: "Isebania Sub County Hospital", county: "Migori County", wards: ["Isibania", "Bukira East", "Nyabasi West"] },
  { facility: "Kegonga Sub County Hospital", county: "Migori County", wards: ["Nyabasi East", "Makerero"] },
  { facility: "Nyacheki Sub County Hospital", county: "Kisii County", wards: ["Nyacheki", "Bassi Central"] },
  { facility: "Marani District Hospital", county: "Kisii County", wards: ["Marani", "Sensi"] },
  { facility: "Kwanza Sub County Hospital", county: "Transnzoia County", wards: ["Kwanza", "Keiyo", "Bidii"] },
  { facility: "Mosoriot Sub County Hospital", county: "Nandi County", wards: ["Lelmokwo/Birbiriet", "Kosirai"] },
  { facility: "Kaptumo Sub County Hospital", county: "Nandi County", wards: ["Kaptumo/Kaboi", "Kapsigilei"] },
  { facility: "Koiwa Sub County Hospital", county: "Bomet County", wards: ["Koiwa", "Kimulot", "Embomos"] },
  { facility: "Londiani Sub County Hospital", county: "Kericho County", wards: ["Londiani", "Kedowa/Soin"] },
  { facility: "Sigowet Sub County Hospital", county: "Kericho County", wards: ["Sigowet", "Kaplelartet"] },
  { facility: "Subukia Sub County Hospital", county: "Nakuru County", wards: ["Subukia", "Waseges"] },
  { facility: "Molo Sub County Hospital", county: "Nakuru County", wards: ["Molo", "Turi", "Mariashoni"] },
  { facility: "Kitengela Sub County Hospital", county: "Kajiado County", wards: ["Oloosirkon/Sholinke", "Kitengela"] },
  { facility: "Ongata Rongai Sub County", county: "Kajiado County", wards: ["Ongata Rongai", "Nkaimurunya"] },
  { facility: "Kihara Sub County Hospital", county: "Kiambu County", wards: ["Kihara", "Karuri"] },
  { facility: "Igegania Sub County Hospital", county: "Kiambu County", wards: ["Ndarugo", "Mang'u"] },
  { facility: "Kandara Sub County Hospital", county: "Muranga County", wards: ["Ng'araria", "Kandara", "Gaichanjiru"] },
  { facility: "Muriranjas Sub County", county: "Muranga County", wards: ["Mugoiri", "Murarandia"] },
  { facility: "Kimiti Level 4 Hospital", county: "Machakos County", wards: ["Matungulu North", "Tala"] },
  { facility: "Mutyambua Sub County", county: "Makueni County", wards: ["Kee", "Kalawa"] },
  { facility: "Makindu Sub County Hospital", county: "Makueni County", wards: ["Makindu", "Nguumo"] },
  { facility: "Mutomo Sub County Hospital", county: "Kitui County", wards: ["Mutomo", "Ikutha"] },
  { facility: "Moi District Hospital Voi", county: "Taita Taveta County", wards: ["Kaloleni", "Voi Central"] },
  { facility: "Taveta District Hospital", county: "Taita Taveta County", wards: ["Mata", "Mahoo", "Mboghoni"] },
  { facility: "Rabai Sub County Hospital", county: "Kilifi County", wards: ["Rabai/Kisurutini", "Mwawesa"] },
  { facility: "Mariakani District Hospital", county: "Kilifi County", wards: ["Mariakani", "Kayafungo"] },
  { facility: "Malindi District Hospital", county: "Kilifi County", wards: ["Shella", "Malindi Central"] },
  { facility: "Kwale Sub County Hospital", county: "Kwale County", wards: ["Tsimba/Golini", "Tiwi"] },
  { facility: "Lungalunga Sub County", county: "Kwale County", wards: ["Vanga", "Lungalunga"] },
  { facility: "Kinango Sub County Hospital", county: "Kwale County", wards: ["Kinango", "Ndavaya"] }
];

const ROLE_PERMISSIONS = {
  "Assessment Officer": ["dashboard", "intake", "assessment", "followup", "support", "training", "reports", "settings"],
  "Cluster Supervisor": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "training", "reports", "settings"],
  "Core Team": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "training", "reports", "settings"],
  "Super Admin": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "training", "reports", "settings"],
  "Referral Officer": ["dashboard", "intake", "escalation", "followup", "training", "reports", "settings"],
  "Caregiver Welfare Lead": ["dashboard", "intake", "followup", "support", "training", "reports", "settings"],
  "Child Protection Lead": ["dashboard", "intake", "assessment", "escalation", "followup", "training", "reports", "settings"],
  "Education Lead": ["dashboard", "intake", "assessment", "followup", "training", "reports", "settings"],
  "ICT Officer": ["dashboard", "intake", "assessment", "escalation", "followup", "training", "reports", "settings"],
  "Security Officer": ["dashboard", "intake", "assessment", "escalation", "followup", "training", "reports", "settings"],
  "HR Supervisor": ["dashboard", "intake", "training", "reports", "settings"],
  "National Admin": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "training", "reports", "settings"],
  "County Coordinator": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "training", "reports", "settings"],
  "Clinician / Assessor": ["dashboard", "intake", "assessment", "followup", "training", "reports", "settings"],
  "Case Manager": ["dashboard", "intake", "assessment", "escalation", "followup", "support", "reports", "settings"],
  "Data Officer": ["dashboard", "reports", "settings"]
};

const VIEWS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "intake", label: "Client Intake" },
  { key: "assessment", label: "Assessment" },
  { key: "escalation", label: "Escalation" },
  { key: "followup", label: "Follow-Up" },
  { key: "support", label: "Caregiver Support" },
  { key: "training", label: "Training" },
  { key: "referral", label: "Referral Tracking" },
  { key: "reports", label: "Reports" },
  { key: "settings", label: "Settings" }
];

const state = loadState();
let activeView = "dashboard";

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const loginSuccess = document.getElementById("loginSuccess");
const loginHelpBtn = document.getElementById("loginHelpBtn");
const loginHelpMenu = document.getElementById("loginHelpMenu");
const showPassword = document.getElementById("showPassword");
const passwordInput = document.getElementById("password");
const captchaWrap = document.getElementById("captchaWrap");
const captchaQuestion = document.getElementById("captchaQuestion");
const captchaAnswer = document.getElementById("captchaAnswer");
const refreshCaptcha = document.getElementById("refreshCaptcha");
const loginPrimaryFields = document.getElementById("loginPrimaryFields");
const twoFactorWrap = document.getElementById("twoFactorWrap");
const twoFactorEmailInput = document.getElementById("twoFactorEmailInput");
const twoFactorCodeInput = document.getElementById("twoFactorCode");
const verifyTwoFactorBtn = document.getElementById("verifyTwoFactorBtn");
const resendTwoFactorBtn = document.getElementById("resendTwoFactorBtn");
const cancelTwoFactorBtn = document.getElementById("cancelTwoFactorBtn");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");
const workspaceSection = document.getElementById("workspaceSection");
const firstPasswordSection = document.getElementById("firstPasswordSection");
const navTabs = document.getElementById("navTabs");
const flowGrid = document.getElementById("flowGrid");
const sessionName = document.getElementById("sessionName");
const sessionRole = document.getElementById("sessionRole");
const logoutBtn = document.getElementById("logoutBtn");
const profileToggle = document.getElementById("profileToggle");
const profileMenu = document.getElementById("profileMenu");
const dashboardHelpBtn = document.getElementById("dashboardHelpBtn");
const dashboardHelpMenu = document.getElementById("dashboardHelpMenu");
const notificationsBtn = document.getElementById("notificationsBtn");
const notificationsPanel = document.getElementById("notificationsPanel");
const notificationsList = document.getElementById("notificationsList");
const notificationCount = document.getElementById("notificationCount");
const markNotificationsRead = document.getElementById("markNotificationsRead");

const intakeForm = document.getElementById("intakeForm");
const assessmentForm = document.getElementById("assessmentForm");
const followupForm = document.getElementById("followupForm");
const supportForm = document.getElementById("supportForm");
const trainingForm = document.getElementById("trainingForm");
const materialForm = document.getElementById("materialForm");
const trainingUpdateForm = document.getElementById("trainingUpdateForm");
const trainingSubmissionForm = document.getElementById("trainingSubmissionForm");
const staffReportForm = document.getElementById("staffReportForm");
const biweeklyReportForm = document.getElementById("biweeklyReportForm");
const generateCaseReportForm = document.getElementById("generateCaseReportForm");
const passwordResetForm = document.getElementById("passwordResetForm");
const assignmentForm = document.getElementById("assignmentForm");
const firstPasswordForm = document.getElementById("firstPasswordForm");
const settingsMenu = document.getElementById("settingsMenu");
const settingsContent = document.getElementById("settingsContent");
const assistantFab = document.getElementById("assistantFab");
const assistantPanel = document.getElementById("assistantPanel");
const assistantClose = document.getElementById("assistantClose");
const assistantMessages = document.getElementById("assistantMessages");
const assistantForm = document.getElementById("assistantForm");
const assistantInput = document.getElementById("assistantInput");

if (loginHelpMenu) loginHelpMenu.hidden = true;
if (dashboardHelpMenu) dashboardHelpMenu.hidden = true;

loginForm.addEventListener("submit", handleLogin);
logoutBtn.addEventListener("click", handleLogout);
if (profileToggle) profileToggle.addEventListener("click", toggleProfileMenu);
intakeForm.addEventListener("submit", handleCreateCase);
assessmentForm.addEventListener("submit", handleAssessCase);
followupForm.addEventListener("submit", handleFollowup);
supportForm.addEventListener("submit", handleSupport);
if (trainingForm) trainingForm.addEventListener("submit", handleTrainingSession);
if (materialForm) materialForm.addEventListener("submit", handleTrainingMaterial);
if (trainingUpdateForm) trainingUpdateForm.addEventListener("submit", handleTrainingUpdate);
if (trainingSubmissionForm) trainingSubmissionForm.addEventListener("submit", handleTrainingSubmission);
if (staffReportForm) staffReportForm.addEventListener("submit", handleSubmitStaffReport);
if (biweeklyReportForm) biweeklyReportForm.addEventListener("submit", handleSubmitBiweeklyReport);
if (generateCaseReportForm) generateCaseReportForm.addEventListener("submit", handleGenerateCaseReport);
if (passwordResetForm) passwordResetForm.addEventListener("submit", handlePasswordReset);
if (assignmentForm) assignmentForm.addEventListener("submit", handleAssignmentUpload);
if (firstPasswordForm) firstPasswordForm.addEventListener("submit", handleFirstPasswordChange);
if (showPassword) showPassword.addEventListener("change", handleShowPassword);
if (refreshCaptcha) refreshCaptcha.addEventListener("click", createCaptcha);
if (loginHelpBtn) loginHelpBtn.addEventListener("click", () => toggleHelpMenu(loginHelpMenu));
if (dashboardHelpBtn) dashboardHelpBtn.addEventListener("click", () => toggleHelpMenu(dashboardHelpMenu));
if (loginHelpMenu) {
  loginHelpMenu.querySelectorAll("[data-help-contact]").forEach((button) => {
    button.addEventListener("click", () => {
      openHelpContact(String(button.getAttribute("data-help-contact") || ""));
      loginHelpMenu.hidden = true;
    });
  });
}
if (dashboardHelpMenu) {
  dashboardHelpMenu.querySelectorAll("[data-help-contact]").forEach((button) => {
    button.addEventListener("click", () => {
      openHelpContact(String(button.getAttribute("data-help-contact") || ""));
      dashboardHelpMenu.hidden = true;
    });
  });
}
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }
  if (loginHelpMenu && !target.closest("#loginHelpBtn") && !target.closest("#loginHelpMenu")) {
    loginHelpMenu.hidden = true;
  }
  if (dashboardHelpMenu && !target.closest("#dashboardHelpBtn") && !target.closest("#dashboardHelpMenu")) {
    dashboardHelpMenu.hidden = true;
  }
  if (profileMenu && !target.closest("#profileToggle") && !target.closest("#profileMenu")) {
    profileMenu.hidden = true;
  }
});
if (intakeForm) {
  const countySelect = intakeForm.querySelector("select[name='county']");
  const facilitySelect = intakeForm.querySelector("select[name='facility']");
  if (countySelect) {
    countySelect.addEventListener("change", () => {
      renderIntakeFacilityOptions(getCurrentUser());
      renderIntakeLocationOptions(getCurrentUser());
    });
  }
  if (facilitySelect) {
    facilitySelect.addEventListener("change", () => renderIntakeLocationOptions(getCurrentUser()));
  }
}
if (notificationsBtn) notificationsBtn.addEventListener("click", toggleNotificationsPanel);
if (markNotificationsRead) markNotificationsRead.addEventListener("click", handleMarkNotificationsRead);
if (verifyTwoFactorBtn) verifyTwoFactorBtn.addEventListener("click", handleVerifyTwoFactor);
if (resendTwoFactorBtn) resendTwoFactorBtn.addEventListener("click", handleResendTwoFactor);
if (cancelTwoFactorBtn) cancelTwoFactorBtn.addEventListener("click", handleCancelTwoFactor);
if (twoFactorCodeInput) {
  twoFactorCodeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleVerifyTwoFactor();
    }
  });
}
if (assistantFab) assistantFab.addEventListener("click", toggleAssistant);
if (assistantClose) assistantClose.addEventListener("click", closeAssistant);
if (assistantForm) assistantForm.addEventListener("submit", handleAssistantSubmit);
setupRealtimeScoringAssist();

let failedLoginAttempts = 0;
let captchaExpected = null;
let pendingSyncTimer = null;
let isSyncingFromServer = false;
let lastLocalWriteAt = 0;
let lastAppliedServerAt = 0;
let hasPendingLocalChanges = false;
let pendingTwoFactor = loadPendingTwoFactor();
let postLoginSuccessMessage = "";
let adminFeatureView = "staffReports";
let settingsViewKey = "users";
let settingsDraft = { createUser: {}, userEdits: {} };
let archiveFolderOpenState = {};
let archiveRequestReviewId = "";
let dashboardCaseOpenState = {};
let assistantLastInsightKey = "";

boot();

function boot() {
  bindTabNavigation();
  renderApp();
  startCrossDeviceSync();
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    parsed.settings = normalizeSettings(parsed.settings);
    parsed.users = normalizeUsers(mergeRequiredUsers(parsed.users || []), parsed.settings);
    parsed.cases = normalizeCases(parsed.cases || []);
    parsed.trainings = Array.isArray(parsed.trainings) ? parsed.trainings : seedTrainings();
    parsed.trainingMaterials = Array.isArray(parsed.trainingMaterials) ? parsed.trainingMaterials : seedTrainingMaterials();
    parsed.trainingSubmissions = Array.isArray(parsed.trainingSubmissions) ? parsed.trainingSubmissions : [];
    parsed.trainingUpdates = Array.isArray(parsed.trainingUpdates) ? parsed.trainingUpdates : seedTrainingUpdates();
    parsed.staffReports = Array.isArray(parsed.staffReports) ? parsed.staffReports : [];
    parsed.archiveAccessRequests = Array.isArray(parsed.archiveAccessRequests) ? parsed.archiveAccessRequests : [];
    parsed.assignmentSubmissions = Array.isArray(parsed.assignmentSubmissions) ? parsed.assignmentSubmissions : [];
    parsed.notifications = Array.isArray(parsed.notifications) ? parsed.notifications : [];
    parsed.trainingMaterials = removeExpiredMaterials(parsed.trainingMaterials);
    parsed.staffReports = removeExpiredApprovedReports(parsed.staffReports);
    const stickySessionUserId = String(localStorage.getItem(SESSION_USER_KEY) || "").trim();
    if (stickySessionUserId) {
      parsed.sessionUserId = stickySessionUserId;
    }
    persistStateToLocal(parsed);
    return parsed;
  }

  const seeded = {
    users: mergeRequiredUsers([
      { id: "u1", username: "officer.nairobi", password: "nepas123", name: "Alex Mwangi", role: "Assessment Officer", county: "Nairobi County", cluster: "Cluster 1" },
      { id: "u2", username: "supervisor.cluster1", password: "nepas123", name: "Grace Atieno", role: "Cluster Supervisor", county: "Kiambu County", cluster: "Cluster 1" }
    ]),
    sessionUserId: null,
    sequence: 4,
    cases: [
      makeSeedCase("NEP-2026-0001", "Brian K.", 10, "Nairobi County", "Cluster 1", "School", "Lucy K.", "assessment", 4, "moderate", "Structured Intervention"),
      makeSeedCase("NEP-2026-0002", "Amina N.", 8, "Kiambu County", "Cluster 1", "Community", "Rashid N.", "escalation", 8, "severe", "Escalation Triggered"),
      makeSeedCase("NEP-2026-0003", "Daniel O.", 12, "Kilifi County", "Cluster 2", "Health Facility", "Janet O.", "followup", 3, "mild", "Community Support")
    ],
    trainings: seedTrainings(),
    trainingMaterials: seedTrainingMaterials(),
    trainingSubmissions: [],
    trainingUpdates: seedTrainingUpdates(),
    staffReports: [],
    archiveAccessRequests: [],
    assignmentSubmissions: [],
    notifications: [],
    settings: makeDefaultSettings(),
    activity: []
  };

  seeded.activity.push({
    ts: nowISO(),
    caseId: "NEP-2026-0002",
    action: "Seeded severe case awaiting review",
    user: "System"
  });

  persistStateToLocal(seeded);
  return seeded;
}

function loadPendingTwoFactor() {
  try {
    const raw = sessionStorage.getItem(PENDING_2FA_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return null;
    }
    if (!parsed.userId || !parsed.email || !parsed.code || !parsed.expiresAt) {
      return null;
    }
    if (Date.now() > Number(parsed.expiresAt || 0)) {
      sessionStorage.removeItem(PENDING_2FA_KEY);
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

function seedTrainings() {
  return [
    {
      id: "TR-001",
      title: "Inclusive Classroom Screening",
      status: "Ongoing",
      date: "2026-02-26",
      location: "Nairobi County Hall",
      audience: "Assessment Officers",
      trainer: "Prof Susannah Leppanen",
      notes: "Day 2 practical screening workshop.",
      updatedAt: nowISO()
    },
    {
      id: "TR-002",
      title: "Severe Case Escalation Readiness",
      status: "Upcoming",
      date: "2026-03-05",
      location: "Kiambu Training Center",
      audience: "Cluster Supervisors",
      trainer: "Prof Susannah Leppanen",
      notes: "Escalation decision matrix and referral pathways.",
      updatedAt: nowISO()
    }
  ];
}

function seedTrainingMaterials() {
  return [];
}

function seedTrainingUpdates() {
  return [
    {
      id: "UPD-001",
      message: "Week 1 training rollout started for Cluster 1 teams.",
      by: "Maxwel Papai",
      ts: nowISO()
    }
  ];
}

function makeDefaultSettings() {
  return {
    organization: {
      country: "Kenya",
      clusters: "2 counties per cluster supervisor",
      levels: ["Country", "Cluster", "Counties", "Sub-Counties", "Facilities", "Community Units"]
    },
    caseManagement: {
      stages: ["Client Identification", "Onboarding", "Assessment", "Intervention", "Escalation", "Follow-Up", "Closed"],
      caseIdFormat: "NEP-YYYY-0001",
      defaultAssignment: "County + Cluster based",
      escalationRule: "Severe composite score -> Direct referral",
      followupIntervalDays: 14
    },
    assessment: {
      tools: ["MCHAT", "DSM criteria", "Developmental milestones", "Behavioral checklists"],
      severeThreshold: 12,
      moderateThreshold: 7
    },
    referral: {
      severePath: "Refer to Specialist",
      moderatePath: "County Assessment Team",
      institutions: ["County Referral Hospitals", "Therapists", "Specialists", "NGOs"],
      neurodevelopmentSpecialist: "Prof Susannah Leppanen",
      medicalSpecialist: "Dr Caleb Barasa",
      nationalReferralCenter: "Neurowell Center of Excellence, Nairobi",
      nationalReferralDescription: "Highly specialized center for advanced neurodevelopmental diagnostics, complex cases, multidisciplinary case review, EEG support, and high clinical and ethical standards."
    },
    notifications: {
      severeCaseSms: true,
      weeklyReportEmail: true,
      inAppAlerts: true
    },
    privacy: {
      countyScopedData: true,
      nationalViewAll: true,
      retentionDays: 3650
    },
    customization: {
      systemName: "NEPAS",
      theme: "Blue"
    },
    reportsConfig: {
      periods: ["Weekly", "Monthly", "Quarterly"],
      exports: ["PDF", "Excel", "CSV"]
    },
    security: {
      twoFactorRequired: true,
      minPasswordLength: 8,
      maxLoginAttempts: 5,
      requireUppercase: true,
      requireNumber: true,
      requireSymbol: true
    },
    customRoles: []
  };
}

function normalizeSettings(settings) {
  const merged = { ...makeDefaultSettings(), ...(settings || {}) };
  merged.customRoles = Array.isArray(settings?.customRoles)
    ? settings.customRoles
        .filter((role) => role && typeof role === "object")
        .map((role) => ({
          name: String(role.name || "").trim(),
          permissions: Array.isArray(role.permissions)
            ? role.permissions.filter((view) => VIEWS.some((item) => item.key === view))
            : []
        }))
        .filter((role) => role.name.length > 0)
    : [];
  merged.referral = {
    ...makeDefaultSettings().referral,
    ...(settings?.referral || {})
  };
  return merged;
}

function mergeRequiredUsers(existingUsers) {
  const cleanedUsers = existingUsers.filter((user) => user.username !== "core.team");
  const requiredUsers = [
    { id: "u1", username: "officer.nairobi", password: "nepas123", name: "Alex Mwangi", email: "officer.nairobi@nepas.local", role: "Assessment Officer", county: "Nairobi County", cluster: "Cluster 1" },
    { id: "u2", username: "supervisor.cluster1", password: "nepas123", name: "Grace Atieno", email: "supervisor.cluster1@nepas.local", role: "Cluster Supervisor", county: "Kiambu County", cluster: "Cluster 1", assignedCounties: ["Kiambu County"] },
    { id: "u3", username: "maxwel.papai", password: "nepas123", name: "Maxwel Papai", email: "thepreciousmaxwell@gmail.com", role: "Super Admin", county: "National", cluster: "HQ" },
    { id: "u4", username: "susannah.leppanen", password: "nepas123", name: "Prof Susannah Leppanen", email: "susannaholepannen@gmail.com", role: "Core Team", county: "National", cluster: "HQ" },
    { id: "u5", username: "pascalia.papai", password: "nepas123", name: "Pascalia Papai", email: "pascalia.papai@gmail.com", role: "Core Team", county: "National", cluster: "HQ" },
    { id: "u6", username: "simon.kamar", password: "nepas123", name: "Simon Kamar", email: "simonkamar371@gmail.com", role: "Core Team", county: "National", cluster: "HQ" },
    { id: "u32", username: "justus.musyoka", password: "nepas123", name: "Dr Justus Musyoka", email: "doctormusyoka@gmail.com", role: "Core Team", county: "National", cluster: "HQ" },
    { id: "u7", username: "caleb.barasa", password: "nepas123", name: "Dr Caleb Barasa", email: "barasacaleb6@gmail.com", role: "Referral Officer", county: "Busia County", cluster: "Cluster 1" },
    { id: "u8", username: "musa.lepose", password: "nepas123", name: "Musa Lepose", email: "leyianmusa17@gmail.com", role: "Referral Officer", county: "Nairobi County", cluster: "Cluster 1" },
    { id: "u9", username: "scovia.ngecho", password: "nepas123", name: "Scovia Ngecho", email: "kabusingescovia@gmail.com", role: "Caregiver Welfare Lead", county: "Kisii County", cluster: "Cluster 2" },
    { id: "u10", username: "silas.osheyo", password: "nepas123", name: "Silas Osheyo", email: "silasosheyo@gmail.com", role: "Child Protection Lead", county: "Bungoma County", cluster: "Cluster 1" },
    { id: "u11", username: "elizabeth.amoit", password: "nepas123", name: "Elizabeth Amoit", email: "liz.andambi.zil24@gmail.com", role: "Education Lead", county: "Transnzoia County", cluster: "Cluster 1" },
    { id: "u12", username: "steve.wafula", password: "nepas123", name: "Steve Wafula", email: "alfysteve26@gmail.com", role: "ICT Officer", county: "National", cluster: "HQ" },
    { id: "u13", username: "rosemary.omunyu", password: "nepas123", name: "Rosemary Omunyu", email: "rosemaryomunyu@gmail.com", role: "HR Supervisor", county: "National", cluster: "HQ" },
    { id: "u14", username: "lilian.iseren", password: "nepas123", name: "Lilian Iseren", email: "lilianjoan96@gmail.com", role: "Cluster Supervisor", county: "Bungoma County", cluster: "Cluster 1", assignedCounties: ["Bungoma County", "Transnzoia County"] },
    { id: "u15", username: "wilson.nalwa", password: "nepas123", name: "Wilson Nalwa", email: "wilsonnalwa37@gmail.com", role: "Cluster Supervisor", county: "Busia County", cluster: "Cluster 1", assignedCounties: ["Busia County", "Kakamega County"] },
    { id: "u16", username: "hudson.obembi", password: "nepas123", name: "Hudson Obembi", email: "hudobembi@gmail.com", role: "Cluster Supervisor", county: "Migori County", cluster: "Cluster 2", assignedCounties: ["Migori County", "Kisii County"] },
    { id: "u17", username: "winnie.adeke", password: "nepas123", name: "Winnie Adeke", email: "winnadeke1@gmail.com", role: "Cluster Supervisor", county: "Nandi County", cluster: "Cluster 2", assignedCounties: ["Nandi County", "Kericho County"] },
    { id: "u18", username: "vincent.maniagi", password: "nepas123", name: "Vincent Maniagi", email: "vinnieand18@gmail.com", role: "Cluster Supervisor", county: "Bomet County", cluster: "Cluster 2", assignedCounties: ["Bomet County", "Nakuru County"] },
    { id: "u19", username: "steve.njoroge", password: "nepas123", name: "Steve Njoroge", email: "snjoroge8140@gmail.com", role: "Cluster Supervisor", county: "Muranga County", cluster: "Cluster 3", assignedCounties: ["Muranga County", "Kitui County"] },
    { id: "u20", username: "mariam.maulid", password: "nepas123", name: "Mariam Maulid", email: "mariammtama@gmail.com", role: "Cluster Supervisor", county: "Kwale County", cluster: "Cluster 4", assignedCounties: ["Kwale County", "Kilifi County"] },
    { id: "u21", username: "dominic.koech", password: "nepas123", name: "Dominic Koech", email: "koechy44@gmail.com", role: "Cluster Supervisor", county: "Nairobi County", cluster: "Cluster 3", assignedCounties: ["Nairobi County", "Machakos County", "Makueni County"], canViewAllReferrals: true },
    { id: "u22", username: "yvonne.shira", password: "nepas123", name: "Yvonne Shira", email: "shiraamco@gmail.com", role: "Cluster Supervisor", county: "Nairobi County", cluster: "Cluster 3", assignedCounties: ["Nairobi County", "Kajiado County", "Taita Taveta County"], escortOfficer: true },
    { id: "u23", username: "chalean.isabella", password: "nepas123", name: "Chalean Isabella", email: "ca.andambi.ch01@gmail.com", role: "ICT Officer", county: "National", cluster: "HQ" },
    { id: "u24", username: "levi.ipala", password: "nepas123", name: "Levi Ipala", email: "ipalalevi1@gmail.com", role: "ICT Officer", county: "National", cluster: "HQ" },
    { id: "u33", username: "eliud.ojala", password: "nepas123", name: "Eliud Ojala", email: "ojala0722530258@gmail.com", role: "Security Officer", county: "National", cluster: "HQ" }
  ];

  const byUsername = new Map(cleanedUsers.map((user) => [user.username, user]));
  requiredUsers.forEach((user) => {
    const existing = byUsername.get(user.username);
    if (!existing) {
      byUsername.set(user.username, { ...user, mustChangePassword: true });
      return;
    }

    byUsername.set(user.username, {
      ...user,
      ...existing,
      mustChangePassword: existing.mustChangePassword !== false
    });

    if (user.username === "eliud.ojala") {
      const merged = byUsername.get(user.username);
      byUsername.set(user.username, {
        ...merged,
        role: "Security Officer",
        county: "National",
        cluster: "HQ"
      });
    }
  });

  return Array.from(byUsername.values());
}

function makeSeedCase(caseId, clientName, age, county, cluster, source, caregiver, stage, score, severity, recommendation) {
  const defaultEscalation = severity === "severe" ? "External Referral" : "Not Required";
  const isReferral = severity === "severe";
  return {
    caseId,
    clientName,
    age,
    county: normalizeCounty(county),
    cluster,
    source,
    caregiver,
    notes: "",
    stage,
    score,
    severity,
    recommendation,
    escalationStatus: defaultEscalation,
    referralFacility: isReferral ? defaultFacilityForCounty(county) : "",
    escortStatus: isReferral ? "Pending Escort" : "Not Applicable",
    referralTimeline: isReferral ? [{ ts: nowISO(), status: "External Referral", by: "System" }] : [],
    arrivedAt: "",
    referralClosedAt: "",
    reviewer: "",
    followups: [],
    support: [],
    registeredAt: nowISO(),
    createdAt: nowISO(),
    updatedAt: nowISO()
  };
}

function saveState() {
  persistStateToLocal(state);
  persistPendingTwoFactor();
  const sessionId = String(state.sessionUserId || "").trim();
  if (sessionId) {
    localStorage.setItem(SESSION_USER_KEY, sessionId);
  } else {
    localStorage.removeItem(SESSION_USER_KEY);
  }
  lastLocalWriteAt = Date.now();
  hasPendingLocalChanges = true;
  scheduleServerSync();
}

function persistStateToLocal(source) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(source));
    return true;
  } catch (error) {
    if (!isQuotaExceeded(error)) {
      throw error;
    }
  }

  // Fallback for browsers with strict localStorage quota: remove heavy base64 payloads.
  const compact = buildCompactState(source);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    return true;
  } catch (_) {
    // Last-resort: keep app running in-memory even if local persistence fails.
    return false;
  }
}

function persistPendingTwoFactor() {
  try {
    if (!pendingTwoFactor) {
      sessionStorage.removeItem(PENDING_2FA_KEY);
      return;
    }
    sessionStorage.setItem(PENDING_2FA_KEY, JSON.stringify(pendingTwoFactor));
  } catch (_) {
    // Keep auth flow functional even if session storage is unavailable.
  }
}

function isQuotaExceeded(error) {
  return !!error && (
    error.name === "QuotaExceededError"
    || error.code === 22
    || String(error.message || "").toLowerCase().includes("quota")
  );
}

function buildCompactState(source) {
  const clone = JSON.parse(JSON.stringify(source || {}));
  if (Array.isArray(clone.assignmentSubmissions)) {
    clone.assignmentSubmissions = clone.assignmentSubmissions.map((item) => {
      const copy = { ...item };
      if (!copy.deletedAt && copy.fileData && String(copy.fileData).startsWith("data:")) {
        copy.fileData = "";
        copy.fileDataStripped = true;
      }
      return copy;
    });
  }
  if (Array.isArray(clone.trainingMaterials)) {
    clone.trainingMaterials = clone.trainingMaterials.map((item) => {
      const copy = { ...item };
      if (copy.fileData && String(copy.fileData).startsWith("data:")) {
        copy.fileData = "";
        copy.fileDataStripped = true;
      }
      return copy;
    });
  }
  if (Array.isArray(clone.trainingSubmissions)) {
    clone.trainingSubmissions = clone.trainingSubmissions.map((item) => {
      const copy = { ...item };
      if (!copy.deletedAt && copy.fileData && String(copy.fileData).startsWith("data:")) {
        copy.fileData = "";
        copy.fileDataStripped = true;
      }
      return copy;
    });
  }
  if (Array.isArray(clone.activity) && clone.activity.length > 600) {
    clone.activity = clone.activity.slice(-600);
  }
  return clone;
}

function getCurrentUser() {
  return state.users.find((user) => user.id === state.sessionUserId) || null;
}

function hasAccess(view) {
  const user = getCurrentUser();
  if (!user) {
    return false;
  }

  if (view === "referral") {
    return canAccessReferralTracking(user);
  }

  if (view === "support") {
    return canAccessSupport(user);
  }

  const permissions = getRolePermissionsMap()[user.role] || [];
  return permissions.includes(view);
}

function canAccessReferralTracking(user) {
  if (!user) {
    return false;
  }
  const username = String(user.username || "").trim().toLowerCase();
  if (user.role === "Core Team") {
    return true;
  }
  return ["caleb.barasa", "musa.lepose", "dominic.koech"].includes(username);
}

function canUpdateReferralStatus(user) {
  if (!user) {
    return false;
  }
  return String(user.username || "").trim().toLowerCase() === "yvonne.shira";
}

function getReferralTrackingCases(user) {
  if (!canAccessReferralTracking(user)) {
    return [];
  }
  if (user.role === "Core Team") {
    return state.cases.filter((c) => c.escalationStatus === "External Referral" || (c.referralTimeline || []).length > 0 || c.referralClosedAt);
  }
  const username = String(user.username || "").trim().toLowerCase();
  if (username === "dominic.koech") {
    return state.cases.filter((c) => c.escalationStatus === "External Referral" || (c.referralTimeline || []).length > 0 || c.referralClosedAt);
  }
  return state.cases.filter((c) => {
    const reviewerName = String(c.reviewer || "").trim().toLowerCase();
    return reviewerName === String(user.name || "").trim().toLowerCase()
      || reviewerName === username
      || (c.escalationStatus === "External Referral" && isAllowedReferralOfficerUsername(username));
  });
}

function renderApp() {
  const user = getCurrentUser();

  if (!user) {
    document.body.classList.remove("authenticated");
    authSection.hidden = false;
    authSection.style.display = "grid";
    appSection.hidden = true;
    appSection.style.display = "";
    if (firstPasswordSection) firstPasswordSection.hidden = true;
    if (workspaceSection) workspaceSection.hidden = false;
    if (pendingTwoFactor) {
      setTwoFactorMode(true, pendingTwoFactor.email);
    } else {
      setTwoFactorMode(false);
    }
    return;
  }

  document.body.classList.add("authenticated");
  authSection.hidden = true;
  authSection.style.display = "none";
  appSection.hidden = false;
  appSection.style.display = "";
  sessionName.textContent = user.name;
  sessionRole.textContent = `${user.role} | ${user.cluster}`;

  const requirePasswordChange = user.mustChangePassword !== false;
  if (firstPasswordSection) {
    firstPasswordSection.hidden = !requirePasswordChange;
  }
  if (workspaceSection) {
    workspaceSection.hidden = requirePasswordChange;
  }
  if (requirePasswordChange) {
    return;
  }

  renderNotifications(user);

  const allowedViews = VIEWS.filter((view) => hasAccess(view.key));
  if (!allowedViews.some((view) => view.key === activeView)) {
    activeView = "dashboard";
  }

  navTabs.innerHTML = renderSidebarNavigation(allowedViews, activeView);

  renderIntakeCountyOptions(user);
  renderIntakeFacilityOptions(user);
  renderIntakeLocationOptions(user);
  safeRender("flow", renderFlow);
  safeRender("dashboard", renderDashboard);
  safeRender("intake", renderIntake);
  safeRender("assessment", renderAssessment);
  safeRender("escalation", renderEscalation);
  safeRender("followup", renderFollowup);
  safeRender("support", renderSupport);
  safeRender("training", renderTraining);
  safeRender("referral", renderReferralTracking);
  safeRender("reports", renderReports);
  safeRender("settings", renderSettings);
  renderVisibleView();
  setDefaultIntakeDateTime();
}

function bindTabNavigation() {
  if (!navTabs) {
    return;
  }
  navTabs.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const button = target.closest(".tab");
    if (!button) {
      return;
    }
    const nextView = button.dataset.view || "dashboard";
    activeView = nextView;
    renderApp();
  });
}

function renderSidebarNavigation(allowedViews, currentView) {
  const allowedByKey = new Map(allowedViews.map((v) => [v.key, v]));
  const iconByKey = {
    dashboard: "◼",
    intake: "›",
    assessment: "›",
    followup: "›",
    escalation: "^",
    support: "❤",
    referral: "⌂",
    training: "◔",
    reports: "▤",
    settings: "⚙"
  };
  const groups = [
    ["dashboard"],
    ["intake", "assessment", "followup", "escalation"],
    ["support", "referral"],
    ["training", "reports", "settings"]
  ];

  const groupHtml = groups
    .map((group, idx) => {
      const buttons = group
        .filter((key) => allowedByKey.has(key))
        .map((key) => {
          const view = allowedByKey.get(key);
          const icon = iconByKey[key] || "•";
          const isActive = key === currentView;
          const itemClass = ["tab", "side-tab", key, isActive ? "active" : ""].join(" ").trim();
          return `<button class="${itemClass}" data-view="${view.key}" type="button"><span class="side-icon">${icon}</span><span>${view.label}</span></button>`;
        })
        .join("");
      if (!buttons) {
        return "";
      }
      const heading = idx === 1 ? `<p class="side-section">Case Management</p>` : "";
      const divider = idx > 0 ? `<div class="side-sep"></div>` : "";
      return `${divider}${heading}${buttons}`;
    })
    .join("");

  return groupHtml;
}

function renderSettings() {
  const user = getCurrentUser();
  if (!settingsMenu || !settingsContent || !user) {
    return;
  }

  state.settings = normalizeSettings(state.settings);
  const canAdmin = canManageUsers(user);
  const sections = getSettingsSectionsForUser(user, canAdmin);
  if (!sections.some((s) => s.key === settingsViewKey)) {
    settingsViewKey = sections[0]?.key || "users";
  }

  settingsMenu.innerHTML = sections
    .map((s) => `<button type="button" class="tab ${settingsViewKey === s.key ? "active" : ""}" data-settings-key="${s.key}">${s.label}</button>`)
    .join("");
  settingsMenu.querySelectorAll("[data-settings-key]").forEach((button) => {
    button.addEventListener("click", () => {
      settingsViewKey = String(button.getAttribute("data-settings-key") || "users");
      renderApp();
    });
  });

  settingsContent.innerHTML = renderSettingsContent(settingsViewKey, user, canAdmin);
  bindSettingsActions(user, canAdmin);
}

function getSettingsSectionsForUser(user, canAdmin) {
  const base = [
    { key: "organization", label: "Organization Structure" },
    { key: "caseManagement", label: "Case Management" },
    { key: "assessmentTools", label: "Assessment Tools" },
    { key: "referralNetwork", label: "Referral Network" },
    { key: "notifications", label: "Notifications" },
    { key: "dataPrivacy", label: "Data Privacy" },
    { key: "reportsConfig", label: "Reports Configuration" },
    { key: "aiAssistant", label: "AI Assistant" },
    { key: "security", label: "Security" }
  ];
  if (canAdmin) {
    return [
      { key: "users", label: "Users" },
      { key: "roles", label: "Roles & Permissions" },
      { key: "accessControl", label: "Access Control" },
      ...base,
      { key: "systemLogs", label: "System Logs" }
    ];
  }
  if (canApproveStaffReports(user)) {
    return [...base, { key: "systemLogs", label: "System Logs" }];
  }
  return base;
}

function renderSettingsContent(key, user, canAdmin) {
  const s = state.settings || makeDefaultSettings();
  const rolePermissions = getRolePermissionsMap();
  const canCreateUsers = canSuperAdmin(user);
  if (key === "users") {
    return `<h4>User & Role Management</h4>
      <p class="muted">Assign roles, activate/deactivate users, reset passwords, and assign county/facility.</p>
      ${canCreateUsers ? `<form id="createUserForm" class="form-grid">
        <label>Full Name<input name="name" value="${escapeAttr(getSettingsDraftValue("createUser", "name", ""))}" required /></label>
        <label>Username<input name="username" value="${escapeAttr(getSettingsDraftValue("createUser", "username", ""))}" required /></label>
        <label>Email<input name="email" type="email" value="${escapeAttr(getSettingsDraftValue("createUser", "email", ""))}" required /></label>
        <label>Role
          <select name="role" required>${Object.keys(rolePermissions).filter((r) => r !== "Referral Officer").map((r) => `<option value="${r}" ${getSettingsDraftValue("createUser", "role", "Assessment Officer") === r ? "selected" : ""}>${r}</option>`).join("")}</select>
        </label>
        <label>County
          <select name="county">${renderCountyOptionsHtml(getSettingsDraftValue("createUser", "county", "Nairobi County"))}</select>
        </label>
        <label>Facility
          <select name="facility">${renderFacilityOptionsHtml(getSettingsDraftValue("createUser", "county", "Nairobi County"), getSettingsDraftValue("createUser", "facility", ""))}</select>
        </label>
        <label>Temporary Password<input name="password" type="text" value="${escapeAttr(getSettingsDraftValue("createUser", "password", "nepas123"))}" required /></label>
        <button class="btn primary" type="submit">Create User</button>
      </form>` : ""}
      <div class="table-wrap"><table><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>County</th><th>Facility</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>${state.users.map((u) => `<tr>
        <td>${u.name}</td><td>${u.username}</td>
        <td>${canAdmin ? `<select data-user-role="${u.id}">${Object.keys(rolePermissions).filter((r) => r !== "Referral Officer" || isAllowedReferralOfficerUsername(u.username)).map((r) => `<option ${getUserEditDraft(u, "role", u.role) === r ? "selected" : ""}>${r}</option>`).join("")}</select>` : u.role}</td>
        <td>${canAdmin ? `<select data-user-county="${u.id}">${renderCountyOptionsHtml(getUserEditDraft(u, "county", u.county || ""))}</select>` : (u.county || "-")}</td>
        <td>${canAdmin ? `<select data-user-facility="${u.id}">${renderFacilityOptionsHtml(getUserEditDraft(u, "county", u.county || ""), getUserEditDraft(u, "facility", u.facility || ""))}</select>` : (u.facility || "-")}</td>
        <td>${u.active === false ? "Inactive" : "Active"}</td>
        <td>${canAdmin ? `<button class="btn ghost" type="button" data-action="toggle-user-active" data-user="${u.id}">${u.active === false ? "Activate" : "Deactivate"}</button>${canCreateUsers && !isRequiredSystemUser(u.username) ? ` <button class="btn danger" type="button" data-action="delete-user" data-user="${u.id}">Delete</button>` : ""}` : "-"}</td>
      </tr>`).join("")}</tbody></table></div>
      ${canAdmin ? `<button class="btn primary" type="button" data-action="save-user-settings">Save User Changes</button>` : ""}`;
  }
  if (key === "roles") {
    return `<h4>Roles & Permissions</h4>
      <p class="muted">Configured role templates.</p>
      ${canCreateUsers ? `<form id="createRoleForm" class="form-grid">
        <label>Role Name<input name="roleName" required /></label>
        <label>Copy Permissions From
          <select name="roleTemplate" required>${Object.keys(rolePermissions).map((r) => `<option value="${r}">${r}</option>`).join("")}</select>
        </label>
        <button class="btn primary" type="submit">Add Role</button>
      </form>` : ""}
      <div class="table-wrap"><table><thead><tr><th>Role</th><th>Views</th></tr></thead>
      <tbody>${Object.entries(rolePermissions).map(([role, views]) => `<tr><td>${role}${isCustomRole(role) && canCreateUsers ? ` <button class="btn ghost" type="button" data-action="remove-role" data-role="${role}">Remove</button>` : ""}</td><td>${views.join(", ")}</td></tr>`).join("")}</tbody></table></div>`;
  }
  if (key === "accessControl") {
    return `<h4>Access Control</h4><p class="muted">Defines geographic assignment by county/facility and role-based limits.</p>`;
  }
  if (key === "organization") {
    return `<h4>Organization Structure</h4><p>${s.organization.country} -> Cluster -> Counties -> Sub-Counties -> Facilities -> Community Units</p>`;
  }
  if (key === "caseManagement") {
    return `<h4>Case Management Settings</h4><p class="muted">Case ID format, stages, escalation and follow-up rules.</p>
      <ul><li>Case ID format: ${s.caseManagement.caseIdFormat}</li><li>Default assignment: ${s.caseManagement.defaultAssignment}</li><li>Escalation: ${s.caseManagement.escalationRule}</li><li>Follow-up interval: ${s.caseManagement.followupIntervalDays} days</li></ul>`;
  }
  if (key === "assessmentTools") {
    return `<h4>Assessment Configuration</h4><ul>${s.assessment.tools.map((t) => `<li>${t}</li>`).join("")}</ul><p>Moderate >= ${s.assessment.moderateThreshold}, Severe >= ${s.assessment.severeThreshold}</p>`;
  }
  if (key === "referralNetwork") {
    return `<h4>Referral & Escalation Settings</h4><p>Severe: ${s.referral.severePath}</p><p>Moderate: ${s.referral.moderatePath}</p><p>Neurodevelopment Specialist: ${s.referral.neurodevelopmentSpecialist}</p><p>Other Medical Specialist: ${s.referral.medicalSpecialist}</p><p>National Referral Center: ${s.referral.nationalReferralCenter}</p><p>${s.referral.nationalReferralDescription}</p>`;
  }
  if (key === "notifications") {
    return `<h4>Notification Settings</h4><p>In-app alerts: ${s.notifications.inAppAlerts ? "Enabled" : "Disabled"}, Severe SMS: ${s.notifications.severeCaseSms ? "Enabled" : "Disabled"}</p>`;
  }
  if (key === "dataPrivacy") {
    return `<h4>Data & Privacy</h4><p>County scoped data: ${s.privacy.countyScopedData ? "On" : "Off"}. Retention: ${s.privacy.retentionDays} days.</p>`;
  }
  if (key === "reportsConfig") {
    return `<h4>Reports & Analytics Configuration</h4><p>Periods: ${s.reportsConfig.periods.join(", ")}</p><p>Exports: ${s.reportsConfig.exports.join(", ")}</p>`;
  }
  if (key === "aiAssistant") {
    return `<h4>AI Assistant</h4><p>Virtual assistant is enabled at bottom-right for guided support.</p>`;
  }
  if (key === "security") {
    return `<h4>Security Settings</h4>
      <p class="muted">2FA, password rules, and login attempts.</p>
      <div class="form-grid">
        <label>Min Password Length<input type="number" id="secMinLength" value="${s.security.minPasswordLength}" ${canAdmin ? "" : "disabled"} /></label>
        <label>Max Login Attempts<input type="number" id="secMaxAttempts" value="${s.security.maxLoginAttempts}" ${canAdmin ? "" : "disabled"} /></label>
      </div>
      ${canAdmin ? `<button class="btn primary" type="button" data-action="save-security-settings">Save Security</button>` : ""}`;
  }
  if (key === "systemLogs") {
    const rows = state.activity
      .slice()
      .sort((a, b) => String(b.ts || "").localeCompare(String(a.ts || "")))
      .slice(0, 100)
      .map((a) => `<tr><td>${formatDateTime(a.ts)}</td><td>${a.user || "-"}</td><td>${a.caseId || "-"}</td><td>${a.action || "-"}</td><td>${a.location || "-"}</td></tr>`)
      .join("");
    return `<h4>System Logs & Audit Trail</h4><div class="table-wrap"><table><thead><tr><th>Time</th><th>User</th><th>Case</th><th>Action</th><th>Location</th></tr></thead><tbody>${rows || `<tr><td colspan="5" class="empty">No logs</td></tr>`}</tbody></table></div>`;
  }
  return `<p class="muted">No settings available.</p>`;
}

function getSettingsDraftValue(section, field, fallback) {
  const sectionDraft = settingsDraft && settingsDraft[section] ? settingsDraft[section] : {};
  const value = sectionDraft[field];
  return value !== undefined ? value : fallback;
}

function getUserEditDraft(user, field, fallback) {
  const userDraft = settingsDraft?.userEdits?.[String(user.id || "")] || {};
  const value = userDraft[field];
  return value !== undefined ? value : fallback;
}

function updateUserEditDraft(userId, field, value) {
  if (!settingsDraft.userEdits) {
    settingsDraft.userEdits = {};
  }
  if (!settingsDraft.userEdits[userId]) {
    settingsDraft.userEdits[userId] = {};
  }
  settingsDraft.userEdits[userId][field] = value;
}

function escapeAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderCountyOptionsHtml(selectedCounty) {
  const normalizedSelected = normalizeCounty(String(selectedCounty || ""));
  return OPERATING_COUNTIES
    .map((county) => `<option value="${county}" ${normalizedSelected === county ? "selected" : ""}>${county}</option>`)
    .join("");
}

function renderFacilityOptionsHtml(county, selectedFacility) {
  const normalizedCounty = normalizeCounty(String(county || ""));
  const currentFacility = String(selectedFacility || "").trim();
  const facilities = getFacilitiesForCounty(normalizedCounty);
  const options = facilities.slice();
  if (currentFacility && !options.includes(currentFacility)) {
    options.push(currentFacility);
  }
  const groupedOptions = normalizedCounty
    ? `<optgroup label="${escapeAttr(normalizedCounty)}">${options
        .map((facility) => `<option value="${escapeAttr(facility)}" ${facility === currentFacility ? "selected" : ""}>${facility}</option>`)
        .join("")}</optgroup>`
    : options
        .map((facility) => {
          const facilityCounty = getFacilityCounty(facility) || "Unassigned";
          return `<option value="${escapeAttr(facility)}" data-county="${escapeAttr(facilityCounty)}" ${facility === currentFacility ? "selected" : ""}>${facilityCounty} - ${facility}</option>`;
        })
        .join("");
  return `<option value="">Select facility</option>${groupedOptions}`;
}

function bindSettingsActions(user, canAdmin) {
  if (!settingsContent || !canAdmin) {
    return;
  }
  const rolePermissions = getRolePermissionsMap();
  function syncCreateUserFacilityOptions() {
    const countySelect = settingsContent.querySelector("#createUserForm select[name='county']");
    const facilitySelect = settingsContent.querySelector("#createUserForm select[name='facility']");
    if (!(countySelect instanceof HTMLSelectElement) || !(facilitySelect instanceof HTMLSelectElement)) {
      return;
    }
    const selectedCounty = normalizeCounty(countySelect.value || "Nairobi County");
    const selectedFacility = String(settingsDraft.createUser.facility || facilitySelect.value || "").trim();
    facilitySelect.innerHTML = renderFacilityOptionsHtml(selectedCounty, selectedFacility);
    settingsDraft.createUser.county = selectedCounty;
    settingsDraft.createUser.facility = facilitySelect.value;
  }

  function syncUserFacilityOptions(userId) {
    const countySelect = settingsContent.querySelector(`[data-user-county='${userId}']`);
    const facilitySelect = settingsContent.querySelector(`[data-user-facility='${userId}']`);
    if (!(countySelect instanceof HTMLSelectElement) || !(facilitySelect instanceof HTMLSelectElement)) {
      return;
    }
    const selectedCounty = normalizeCounty(countySelect.value || "");
    const selectedFacility = getUserEditDraft({ id: userId }, "facility", facilitySelect.value || "");
    facilitySelect.innerHTML = renderFacilityOptionsHtml(selectedCounty, selectedFacility);
    updateUserEditDraft(userId, "county", selectedCounty);
    updateUserEditDraft(userId, "facility", facilitySelect.value);
  }

  const createUserForm = settingsContent.querySelector("#createUserForm");
  if (createUserForm) {
    createUserForm.querySelectorAll("input, select").forEach((field) => {
      field.addEventListener("input", () => {
        settingsDraft.createUser[String(field.getAttribute("name") || "")] = field.value;
      });
      field.addEventListener("change", () => {
        settingsDraft.createUser[String(field.getAttribute("name") || "")] = field.value;
        if (field.getAttribute("name") === "county") {
          syncCreateUserFacilityOptions();
        }
      });
    });
    syncCreateUserFacilityOptions();
  }
  if (createUserForm && canSuperAdmin(user)) {
    createUserForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(createUserForm);
      const username = String(formData.get("username") || "").trim().toLowerCase();
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim().toLowerCase();
      const role = String(formData.get("role") || "").trim();
      const password = String(formData.get("password") || "").trim();
      if (!username || !name || !email || !rolePermissions[role]) {
        return;
      }
      if (state.users.some((u) => String(u.username || "").trim().toLowerCase() === username)) {
        alert("Username already exists.");
        return;
      }
      const userId = `u${Date.now()}`;
      const county = normalizeCounty(String(formData.get("county") || "Nairobi County"));
      const facility = String(formData.get("facility") || "").trim();
      state.users.push({
        id: userId,
        username,
        email,
        password: password || "nepas123",
        name,
        role,
        county,
        facility,
        cluster: deriveClusterForCounty(county),
        active: true,
        mustChangePassword: true
      });
      addActivity("SETTINGS", `User created: ${username}`, user.name);
      settingsDraft.createUser = {};
      saveState();
      renderApp();
    });
  }

  const createRoleForm = settingsContent.querySelector("#createRoleForm");
  if (createRoleForm && canSuperAdmin(user)) {
    createRoleForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(createRoleForm);
      const roleName = String(formData.get("roleName") || "").trim();
      const template = String(formData.get("roleTemplate") || "").trim();
      if (!roleName || rolePermissions[roleName]) {
        alert("Enter a unique role name.");
        return;
      }
      const permissions = [...(rolePermissions[template] || [])];
      state.settings.customRoles = Array.isArray(state.settings.customRoles) ? state.settings.customRoles : [];
      state.settings.customRoles.push({ name: roleName, permissions });
      addActivity("SETTINGS", `Role created: ${roleName}`, user.name);
      saveState();
      renderApp();
    });
  }

  settingsContent.querySelectorAll("[data-action='remove-role']").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!canSuperAdmin(user)) {
        return;
      }
      const roleName = String(btn.getAttribute("data-role") || "").trim();
      state.settings.customRoles = (state.settings.customRoles || []).filter((role) => role.name !== roleName);
      state.users.forEach((u) => {
        if (u.role === roleName) {
          u.role = "Assessment Officer";
        }
      });
      addActivity("SETTINGS", `Role removed: ${roleName}`, user.name);
      saveState();
      renderApp();
    });
  });

  const saveUsersBtn = settingsContent.querySelector("[data-action='save-user-settings']");
  settingsContent.querySelectorAll("[data-user-role], [data-user-county], [data-user-facility]").forEach((field) => {
    const userId = String(field.getAttribute("data-user-role") || field.getAttribute("data-user-county") || field.getAttribute("data-user-facility") || "");
    const fieldName = field.hasAttribute("data-user-role")
      ? "role"
      : field.hasAttribute("data-user-county")
        ? "county"
        : "facility";
    field.addEventListener("input", () => {
      updateUserEditDraft(userId, fieldName, field.value);
    });
    field.addEventListener("change", () => {
      updateUserEditDraft(userId, fieldName, field.value);
      if (field.hasAttribute("data-user-county")) {
        syncUserFacilityOptions(userId);
      }
    });
  });
  settingsContent.querySelectorAll("[data-user-county]").forEach((field) => {
    const userId = String(field.getAttribute("data-user-county") || "");
    if (userId) {
      syncUserFacilityOptions(userId);
    }
  });
  if (saveUsersBtn) {
    saveUsersBtn.addEventListener("click", () => {
      state.users.forEach((u) => {
        const roleInput = settingsContent.querySelector(`[data-user-role='${u.id}']`);
        const countyInput = settingsContent.querySelector(`[data-user-county='${u.id}']`);
        const facilityInput = settingsContent.querySelector(`[data-user-facility='${u.id}']`);
        if (roleInput instanceof HTMLSelectElement && rolePermissions[roleInput.value]) {
          if (roleInput.value === "Referral Officer" && !isAllowedReferralOfficerUsername(u.username)) {
            u.role = "Assessment Officer";
          } else {
          u.role = roleInput.value;
          }
        }
        if (countyInput instanceof HTMLSelectElement) {
          u.county = normalizeCounty(String(countyInput.value || u.county));
        }
        if (facilityInput instanceof HTMLSelectElement) {
          u.facility = String(facilityInput.value || "");
        }
        u.cluster = deriveClusterForCounty(u.county);
      });
      settingsDraft.userEdits = {};
      addActivity("SETTINGS", "User/role settings updated", user.name);
      saveState();
      renderApp();
    });
  }

  settingsContent.querySelectorAll("[data-action='toggle-user-active']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const userId = String(btn.getAttribute("data-user") || "");
      const target = state.users.find((u) => u.id === userId);
      if (!target) {
        return;
      }
      target.active = target.active === false ? true : false;
      addActivity("SETTINGS", `User ${target.username} ${target.active === false ? "deactivated" : "activated"}`, user.name);
      saveState();
      renderApp();
    });
  });

  settingsContent.querySelectorAll("[data-action='delete-user']").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!canSuperAdmin(user)) {
        return;
      }
      const userId = String(btn.getAttribute("data-user") || "");
      const target = state.users.find((u) => u.id === userId);
      if (!target || isRequiredSystemUser(target.username) || target.id === user.id) {
        return;
      }
      state.users = state.users.filter((u) => u.id !== userId);
      addActivity("SETTINGS", `User deleted: ${target.username}`, user.name);
      saveState();
      renderApp();
    });
  });

  const saveSecurityBtn = settingsContent.querySelector("[data-action='save-security-settings']");
  if (saveSecurityBtn) {
    saveSecurityBtn.addEventListener("click", () => {
      const minLen = Number((settingsContent.querySelector("#secMinLength") || {}).value || 8);
      const maxAttempts = Number((settingsContent.querySelector("#secMaxAttempts") || {}).value || 5);
      state.settings.security.minPasswordLength = Math.max(6, minLen);
      state.settings.security.maxLoginAttempts = Math.max(3, maxAttempts);
      addActivity("SETTINGS", "Security settings updated", user.name);
      saveState();
      renderApp();
    });
  }
}

function safeRender(name, fn) {
  try {
    fn();
  } catch (error) {
    console.error(`Render error in ${name}:`, error);
  }
}

function renderVisibleView() {
  const allViews = document.querySelectorAll(".view");
  allViews.forEach((view) => {
    const key = view.id.replace("view-", "");
    const show = key === activeView && hasAccess(key);
    view.hidden = !show;
  });
}

function renderFlow() {
  const counts = {
    identification: state.cases.filter((c) => c.stage === "identification").length,
    onboarding: state.cases.filter((c) => c.stage === "onboarding").length,
    assessment: state.cases.filter((c) => c.stage === "assessment").length,
    intervention: state.cases.filter((c) => c.stage === "intervention").length,
    escalation: state.cases.filter((c) => c.stage === "escalation").length,
    followup: state.cases.filter((c) => c.stage === "followup").length,
    closed: state.cases.filter((c) => c.stage === "closed").length
  };

  const labels = [
    ["Client Identification", counts.identification],
    ["Onboarding", counts.onboarding],
    ["Assessment", counts.assessment],
    ["Intervention", counts.intervention],
    ["Escalation", counts.escalation],
    ["Follow-Up", counts.followup],
    ["Closed", counts.closed]
  ];

  flowGrid.innerHTML = labels
    .map(([label, count]) => `<div class="flow-node"><h4>${label}</h4><p>${count}</p></div>`)
    .join("");
}

function renderDashboard() {
  const user = getCurrentUser();
  const visibleCases = getVisibleCases(user);
  const canViewNames = canViewClientNames(user);
  const successBanner = postLoginSuccessMessage
    ? `<p class="success">${postLoginSuccessMessage}</p>`
    : "";
  postLoginSuccessMessage = "";

  const mild = visibleCases.filter((c) => c.severity === "mild").length;
  const moderate = visibleCases.filter((c) => c.severity === "moderate").length;
  const severe = visibleCases.filter((c) => c.severity === "severe").length;
  const byCounty = new Map();
  visibleCases.forEach((c) => {
    const county = normalizeCounty(String(c.county || "Unassigned"));
    if (!byCounty.has(county)) {
      byCounty.set(county, []);
    }
    byCounty.get(county).push(c);
  });

  const assistInsights = renderPredictiveAssist(visibleCases);

  const html = `
    <h3>Dashboard</h3>
    ${successBanner}
    <p class="muted">Overview for ${user.role}. Cases shown according to your access scope.</p>
    <div class="kpi-grid">
      <div class="kpi"><p>Total Cases</p><p class="num">${visibleCases.length}</p></div>
      <div class="kpi"><p>Mild</p><p class="num">${mild}</p></div>
      <div class="kpi"><p>Moderate</p><p class="num">${moderate}</p></div>
      <div class="kpi"><p>Severe</p><p class="num">${severe}</p></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Case ID</th><th>County</th><th>Stage</th><th>Severity</th><th>Updated</th>
          </tr>
        </thead>
        <tbody>
          ${Array.from(byCounty.entries())
            .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
            .map(([county, cases]) => {
              const rows = cases
                .slice()
                .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
                .map((c) => {
                  const isOpen = !!dashboardCaseOpenState[c.caseId];
                  const clientLabel = canViewNames && c.clientName ? c.clientName : "Hidden";
                  const details = `<tr class="folder-row dashboard-case-detail"><td colspan="5">
                    <div class="detail-card">
                      <div class="detail-grid">
                        <div><strong>Case ID:</strong> ${c.caseId}</div>
                        <div><strong>Client Name:</strong> ${clientLabel}</div>
                        <div><strong>County:</strong> ${c.county || "-"}</div>
                        <div><strong>Facility:</strong> ${c.facility || "-"}</div>
                        <div><strong>Village/Ward:</strong> ${c.location || "-"}</div>
                        <div><strong>Caregiver:</strong> ${c.caregiver || "-"}</div>
                        <div><strong>Source:</strong> ${c.source || "-"}</div>
                        <div><strong>Stage:</strong> ${title(c.stage)}</div>
                        <div><strong>Severity:</strong> ${title(c.severity)}</div>
                        <div><strong>Recommendation:</strong> ${c.recommendation || "-"}</div>
                        <div><strong>Registered:</strong> ${formatDateTime(c.registeredAt || c.createdAt)}</div>
                        <div><strong>Updated:</strong> ${formatDateTime(c.updatedAt)}</div>
                        <div><strong>Referral Facility:</strong> ${c.referralFacility || "-"}</div>
                        <div><strong>Escort Status:</strong> ${c.escortStatus || "-"}</div>
                      </div>
                      <div class="detail-notes"><strong>Notes:</strong> ${c.notes ? escapeHtml(c.notes).replace(/\n/g, "<br>") : "-"}</div>
                    </div>
                  </td></tr>`;
                  return `<tr>
                    <td><button type="button" class="btn ghost" data-dashboard-case="${c.caseId}">${c.caseId}</button></td>
                    <td>${c.county}</td>
                    <td>${title(c.stage)}</td>
                    <td>${severityBadge(c.severity)}</td>
                    <td>${formatDateTime(c.updatedAt)}</td>
                  </tr>${isOpen ? details : ""}`;
                })
                .join("");
              return `<tr class="folder-row"><td colspan="5"><strong>${county}</strong></td></tr>${rows}`;
            })
            .join("")}
        </tbody>
      </table>
    </div>
    ${assistInsights}
  `;

  document.getElementById("view-dashboard").innerHTML = html;
  const dashboard = document.getElementById("view-dashboard");
  if (dashboard) {
    dashboard.querySelectorAll("[data-dashboard-case]").forEach((button) => {
      button.addEventListener("click", () => {
        const caseId = String(button.getAttribute("data-dashboard-case") || "");
        dashboardCaseOpenState[caseId] = !dashboardCaseOpenState[caseId];
        renderApp();
      });
    });
    dashboard.querySelectorAll(".assist-link[data-assist-list]").forEach((button) => {
      button.addEventListener("click", () => {
        const list = String(button.getAttribute("data-assist-list") || "");
        const ids = list ? list.split(",").filter(Boolean) : [];
        renderAssistCaseList(ids);
      });
    });
  }
}

function renderAssistCaseList(caseIds) {
  const wrap = document.getElementById("assistCaseList");
  if (!wrap) {
    return;
  }
  if (!Array.isArray(caseIds) || caseIds.length === 0) {
    wrap.hidden = true;
    wrap.innerHTML = "";
    return;
  }
  const rows = caseIds
    .map((id) => findCase(String(id)))
    .filter(Boolean)
    .map((c) => `<tr><td>${c.caseId}</td><td>${c.county}</td><td>${title(c.stage)}</td><td>${severityBadge(c.severity)}</td><td>${formatDateTime(c.updatedAt)}</td></tr>`)
    .join("");
  wrap.innerHTML = `<table>
    <thead><tr><th>Assigned ID</th><th>County</th><th>Stage</th><th>Severity</th><th>Updated</th></tr></thead>
    <tbody>${rows || `<tr><td colspan="5" class="empty">No matching cases.</td></tr>`}</tbody>
  </table>`;
  wrap.hidden = false;
}

function renderNationalIntelligence(user) {
  const canViewNational = !!user && (user.role === "Core Team" || user.role === "Super Admin");
  if (!canViewNational) {
    return "";
  }
  const all = state.cases || [];
  const counts = {
    autism: 0,
    adhd: 0,
    speech: 0,
    other: 0
  };
  const byCounty = new Map();
  all.forEach((c) => {
    const condition = inferCondition(c);
    if (condition in counts) {
      counts[condition] += 1;
    } else {
      counts.other += 1;
    }
    const county = String(c.county || "Unknown");
    byCounty.set(county, (byCounty.get(county) || 0) + 1);
  });
  const hotspots = Array.from(byCounty.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([county, n]) => `${county} (${n})`)
    .join(", ") || "-";
  return `<section id="nationalIntelligenceBlock" class="kpi intelligence">
    <h4>National Neurodevelopment Data Intelligence</h4>
    <p><strong>Total Registered Cases:</strong> ${all.length}</p>
    <p>Autism: ${counts.autism} | ADHD: ${counts.adhd} | Speech Delay: ${counts.speech} | Other: ${counts.other}</p>
    <p><strong>High prevalence counties:</strong> ${hotspots}</p>
  </section>`;
}

function renderPredictiveAssist(visibleCases) {
  const now = Date.now();
  const missed = visibleCases.filter((c) => {
    const logs = Array.isArray(c.followups) ? c.followups : [];
    if (logs.length === 0 && c.stage !== "closed") {
      const updated = new Date(String(c.updatedAt || "")).getTime();
      return Number.isFinite(updated) && (now - updated) > 30 * 24 * 60 * 60 * 1000;
    }
    const last = logs[logs.length - 1];
    const ts = new Date(String(last?.ts || "")).getTime();
    return Number.isFinite(ts) && (now - ts) > 30 * 24 * 60 * 60 * 1000 && c.stage !== "closed";
  });
  const highRisk = visibleCases.filter((c) => c.severity === "severe" && c.escalationStatus !== "Approved");
  const suggestion = highRisk[0]
    ? `Case ${highRisk[0].caseId} shows high-risk profile. Recommended: Full developmental assessment, speech therapy referral, parent counselling.`
    : "No immediate high-risk alert.";

  const highRiskIds = highRisk.map((c) => c.caseId).join(",");
  const missedIds = missed.map((c) => c.caseId).join(",");

  return `<section class="kpi intelligence assist">
    <h4>NEPAS Assist (Predictive Case Management)</h4>
    <p>${suggestion}</p>
    <p><strong>Missed follow-up alerts (30+ days):</strong> <button type="button" class="btn ghost assist-link" data-assist-list="${missedIds}" ${missed.length ? "" : "disabled"}>${missed.length}</button></p>
    <p><strong>Likely escalation cases:</strong> <button type="button" class="btn ghost assist-link" data-assist-list="${highRiskIds}" ${highRisk.length ? "" : "disabled"}>${highRisk.length}</button></p>
    <div id="assistCaseList" class="table-wrap" hidden></div>
  </section>`;
}

function renderIntake() {
  const user = getCurrentUser();
  const tbody = document.getElementById("intakeTable");
  const visibleCases = getVisibleCases(user);
  const canViewNames = canViewClientNames(user);

  const rows = visibleCases
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((c) => {
      const canAdvance = hasAccess("intake") && (c.stage === "identification" || c.stage === "onboarding");
      return `<tr>
        <td>${formatClientDisplay(c, canViewNames)}</td>
        <td>${formatDateTime(c.registeredAt || c.createdAt)}</td>
        <td>${c.county}</td>
        <td>${title(c.stage)}</td>
        <td>${severityBadge(c.severity)}</td>
        <td>${canAdvance ? `<button class="btn ghost" data-action="advance-onboarding" data-case="${c.caseId}">Move to Assessment</button>` : "-"}</td>
      </tr>`;
    })
    .join("");

  tbody.innerHTML = rows || `<tr><td colspan="6" class="empty">No cases available.</td></tr>`;

  tbody.querySelectorAll("[data-action='advance-onboarding']").forEach((button) => {
    button.addEventListener("click", () => {
      const c = findCase(button.dataset.case);
      if (!c) return;
      c.stage = "assessment";
      c.updatedAt = nowISO();
      addActivity(c.caseId, "Moved from onboarding to assessment");
      saveState();
      renderApp();
    });
  });
}

function renderAssessment() {
  const user = getCurrentUser();
  const options = getVisibleCases(user).filter((c) => ["assessment", "onboarding", "intervention"].includes(c.stage));
  const select = document.getElementById("assessmentCase");
  const previousValue = String(select.value || "");
  select.innerHTML = `<option value="">Select case</option>` + options.map((c) => `<option value="${c.caseId}">${c.caseId}</option>`).join("");
  if (previousValue && options.some((c) => c.caseId === previousValue)) {
    select.value = previousValue;
  }

  const tbody = document.getElementById("assessmentTable");
  const assessedCases = getVisibleCases(user)
    .filter((c) => c.score)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  tbody.innerHTML = assessedCases
    .map(
      (c) => `<tr>
      <td>${c.caseId}</td>
      <td>${c.score}</td>
      <td>${severityBadge(c.severity)}</td>
      <td>${c.recommendation || "-"}</td>
      <td>${formatDateTime(c.updatedAt)}</td>
    </tr>`
    )
    .join("") || `<tr><td colspan="5" class="empty">No assessments recorded.</td></tr>`;
}

function renderEscalation() {
  const user = getCurrentUser();
  const canReview = ["Cluster Supervisor", "Core Team", "Super Admin", "Referral Officer"].includes(user.role);
  const canEscortUpdate = canUpdateReferralStatus(user);
  const tbody = document.getElementById("escalationTable");
  const escalated = getVisibleCases(user).filter((c) => c.severity === "severe" || c.stage === "escalation");

  tbody.innerHTML = escalated
    .map((c) => {
      let actionHtml = "-";

      if (canReview) {
        if (c.escalationStatus === "Pending Review") {
          actionHtml = `<button class="btn ghost" data-action="external" data-case="${c.caseId}">External Referral</button>
          <button class="btn ghost" data-action="internal" data-case="${c.caseId}">Internal Review</button>`;
        } else if (c.escalationStatus === "Internal Review") {
          actionHtml = `<button class="btn primary" data-action="approve" data-case="${c.caseId}">Approve</button>`;
        } else if (c.escalationStatus === "External Referral" && canEscortUpdate) {
          actionHtml = `<button class="btn ghost" data-action="escort-update" data-case="${c.caseId}">Update Escort Status</button>`;
        }
      }

      return `<tr>
        <td>${c.caseId}</td>
        <td>${severityBadge(c.severity)}</td>
        <td>${c.escalationStatus}</td>
        <td>${c.referralFacility || "-"}</td>
        <td>${c.escortStatus || "-"}</td>
        <td>${c.reviewer || "-"}</td>
        <td>${actionHtml}</td>
      </tr>`;
    })
    .join("") || `<tr><td colspan="7" class="empty">No escalated cases.</td></tr>`;

  tbody.querySelectorAll("button[data-case]").forEach((button) => {
    button.addEventListener("click", () => {
      const c = findCase(button.dataset.case);
      if (!c) return;
      const userNow = getCurrentUser();

      if (button.dataset.action === "external") {
        c.escalationStatus = "External Referral";
        c.reviewer = assignReferralOfficer(c, c.probableCondition);
        c.referralFacility = resolveReferralFacility(c, c.county, c.severity, c.probableCondition);
        c.escortStatus = "Pending Escort";
        pushReferralTimeline(c, "External Referral", userNow.name);
        addActivity(c.caseId, "Marked for external referral");
      }

      if (button.dataset.action === "internal") {
        c.escalationStatus = "Internal Review";
        c.reviewer = userNow.name;
        pushReferralTimeline(c, "Internal Review", userNow.name);
        addActivity(c.caseId, "Moved to internal review");
      }

      if (button.dataset.action === "approve") {
        c.escalationStatus = "Approved";
        c.stage = "followup";
        c.reviewer = userNow.name;
        pushReferralTimeline(c, "Escalation Approved", userNow.name);
        addActivity(c.caseId, "Escalation approved; case moved to follow-up");
      }

      if (button.dataset.action === "escort-update") {
        const nextStatus = nextEscortStatus(c.escortStatus);
        c.escortStatus = nextStatus;
        pushReferralTimeline(c, nextStatus, userNow.name);
        if (nextStatus === "Arrived at Facility" && !c.arrivedAt) {
          c.arrivedAt = nowISO();
        }
        if (nextStatus === "Referral Completed" && !c.referralClosedAt) {
          c.referralClosedAt = nowISO();
        }
        addActivity(c.caseId, `Escort status updated: ${nextStatus}`, userNow.name);
      }

      c.updatedAt = nowISO();
      saveState();
      renderApp();
    });
  });
}

function renderFollowup() {
  const user = getCurrentUser();
  const followupCases = getVisibleCases(user).filter((c) => ["followup", "intervention", "escalation"].includes(c.stage));

  const select = document.getElementById("followupCase");
  select.innerHTML = `<option value="">Select case</option>` + followupCases.map((c) => `<option value="${c.caseId}">${c.caseId}</option>`).join("");

  const tbody = document.getElementById("followupTable");
  tbody.innerHTML = followupCases
    .map((c) => {
      const logs = Array.isArray(c.followups) ? c.followups : [];
      const last = logs[logs.length - 1];
      return `<tr>
        <td>${c.caseId}</td>
        <td>${last ? last.outcome : "-"}</td>
        <td>${logs.length}</td>
        <td>${title(c.stage)}</td>
      </tr>`;
    })
    .join("") || `<tr><td colspan="4" class="empty">No follow-up records yet.</td></tr>`;
}

function renderSupport() {
  const user = getCurrentUser();
  if (!canAccessSupport(user)) {
    return;
  }
  const supportCases = getVisibleCases(user);

  const select = document.getElementById("supportCase");
  select.innerHTML = `<option value="">Select case</option>` + supportCases.map((c) => `<option value="${c.caseId}">${c.caseId}</option>`).join("");

  const tbody = document.getElementById("supportTable");
  tbody.innerHTML = supportCases
    .map((c) => {
      const supportLogs = Array.isArray(c.support) ? c.support : [];
      const latest = supportLogs[supportLogs.length - 1];
      return `<tr>
        <td>${c.caseId}</td>
        <td>${latest ? latest.service : "-"}</td>
        <td>${supportLogs.length}</td>
        <td>${formatDateTime(c.updatedAt)}</td>
      </tr>`;
    })
    .join("") || `<tr><td colspan="4" class="empty">No caregiver support entries yet.</td></tr>`;
}

function renderTraining() {
  const user = getCurrentUser();
  const materialCountBefore = (state.trainingMaterials || []).length;
  state.trainingMaterials = removeExpiredMaterials(state.trainingMaterials || []);
  if (state.trainingMaterials.length !== materialCountBefore) {
    saveState();
  }
  state.trainingSubmissions = Array.isArray(state.trainingSubmissions) ? state.trainingSubmissions : [];
  const sessions = state.trainings
    .slice()
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));

  const ongoing = sessions.filter((s) => s.status === "Ongoing").length;
  const upcoming = sessions.filter((s) => s.status === "Upcoming").length;
  const completed = sessions.filter((s) => s.status === "Completed").length;

  const summary = document.getElementById("trainingSummary");
  if (summary) {
    summary.innerHTML = [
      ["Ongoing Trainings", ongoing],
      ["Upcoming Trainings", upcoming],
      ["Completed Trainings", completed],
      ["Learning Materials", state.trainingMaterials.length]
    ]
      .map(([label, num]) => `<div class="kpi"><p>${label}</p><p class="num">${num}</p></div>`)
      .join("");
  }

  const table = document.getElementById("trainingTable");
  if (table) {
    table.innerHTML = sessions
      .map(
        (s) => `<tr>
          <td>${s.title}</td>
          <td><span class="tag ${String(s.status).toLowerCase()}">${s.status}</span></td>
          <td>${s.date || "-"}</td>
          <td>${s.location || "-"}</td>
          <td>${s.audience || "-"}</td>
          <td>${s.trainer || "-"}</td>
        </tr>`
      )
      .join("") || `<tr><td colspan="6" class="empty">No training sessions scheduled.</td></tr>`;
  }

  const trainerTools = document.getElementById("trainerTools");
  if (trainerTools) {
    trainerTools.hidden = !isTrainer(user);
  }

  const adminTools = document.getElementById("adminTools");
  if (adminTools) {
    adminTools.hidden = !canPublishTrainingUpdates(user);
  }

  const submissionTools = document.getElementById("trainingSubmissionTools");
  if (submissionTools) {
    submissionTools.hidden = !hasAccess("training");
  }

  const canApproveTrainingDocs = canApproveStaffReports(user);
  const trainingSubmissionTable = document.getElementById("trainingSubmissionTable");
  if (trainingSubmissionTable) {
    const queue = state.trainingSubmissions
      .filter((item) => !item.deletedAt)
      .filter((item) => canApproveTrainingDocs || String(item.submittedByUsername || "").trim().toLowerCase() === String(user.username || "").trim().toLowerCase())
      .slice()
      .sort((a, b) => String(b.submittedAt || "").localeCompare(String(a.submittedAt || "")));
    trainingSubmissionTable.innerHTML = queue
      .map((item) => {
        const fileCell = canApproveTrainingDocs
          ? item.fileData
            ? `<a href="${item.fileData}" download="${item.fileName || "training-file"}">Download</a>`
            : item.fileDataStripped
              ? `<span class="cloud-badge">File stored in cloud</span>`
              : "-"
          : "Restricted";
        const actionCell = canApproveTrainingDocs
          ? `${item.status !== "Approved" ? `<button class="btn ghost" type="button" data-action="approve-training-submission" data-training-submission="${item.id}">Approve</button>` : ""} <button class="btn danger" type="button" data-action="delete-training-submission" data-training-submission="${item.id}">Delete</button>`.trim()
          : "-";
        return `<tr>
          <td>${item.id}</td>
          <td>${item.title}</td>
          <td>${item.category}</td>
          <td>${item.submittedBy}</td>
          <td>${item.status}</td>
          <td>${formatDateTime(item.submittedAt)}</td>
          <td>${item.approvedBy || "-"}</td>
          <td>${fileCell}</td>
          <td>${actionCell || "-"}</td>
        </tr>`;
      })
      .join("") || `<tr><td colspan="9" class="empty">No training uploads available.</td></tr>`;

    trainingSubmissionTable.querySelectorAll("[data-action='approve-training-submission']").forEach((button) => {
      button.addEventListener("click", () => {
        const record = state.trainingSubmissions.find((item) => item.id === button.getAttribute("data-training-submission"));
        const current = getCurrentUser();
        if (!record || !canApproveStaffReports(current)) {
          return;
        }
        record.status = "Approved";
        record.approvedBy = current.name;
        record.approvedAt = nowISO();
        record.updatedAt = record.approvedAt;
        notifyUserByUsername(record.submittedByUsername, `Your training upload ${record.id} was approved by ${current.name}.`);
        addActivity("TRAINING", `Training upload approved: ${record.id}`, current.name);
        saveState();
        renderApp();
      });
    });

    trainingSubmissionTable.querySelectorAll("[data-action='delete-training-submission']").forEach((button) => {
      button.addEventListener("click", () => {
        const record = state.trainingSubmissions.find((item) => item.id === button.getAttribute("data-training-submission"));
        const current = getCurrentUser();
        if (!record || !canApproveStaffReports(current)) {
          return;
        }
        record.deletedAt = nowISO();
        record.updatedAt = record.deletedAt;
        addActivity("TRAINING", `Training upload deleted: ${record.id}`, current.name);
        saveState();
        renderApp();
      });
    });
  }

  const materialTable = document.getElementById("materialTable");
  if (materialTable) {
    materialTable.innerHTML = state.trainingMaterials
      .slice()
      .sort((a, b) => b.ts.localeCompare(a.ts))
      .map(
        (m) => `<tr>
          <td>${formatDateTime(m.ts)}</td>
          <td>${m.title}</td>
          <td>${m.fileData
            ? `<a href="${m.fileData}" download="${m.fileName || "material.pdf"}">Download PDF</a>`
            : m.fileDataStripped
              ? `<span class="cloud-badge">File stored in cloud</span>`
              : "-"}</td>
          <td>${formatDateTime(m.expiresAt)}</td>
          <td>${m.by}</td>
        </tr>`
      )
      .join("") || `<tr><td colspan="5" class="empty">No active learning materials.</td></tr>`;
  }

  const updatesBox = document.getElementById("trainingUpdates");
  if (updatesBox) {
    updatesBox.innerHTML = state.trainingUpdates
      .slice()
      .sort((a, b) => b.ts.localeCompare(a.ts))
      .map(
        (u) => `<article class="update-item">
          <p>${u.message}</p>
          <small>${formatDateTime(u.ts)} | ${u.by}</small>
        </article>`
      )
      .join("") || `<p class="empty">No training updates yet.</p>`;
  }
}

function renderReferralTracking() {
  const user = getCurrentUser();
  const referred = getReferralTrackingCases(user)
    .filter((c) => c.escalationStatus === "External Referral" || (c.referralTimeline || []).length > 0 || c.referralClosedAt)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const summary = document.getElementById("referralSummary");
  if (summary) {
    const pendingEscort = referred.filter((c) => c.escortStatus === "Pending Escort").length;
    const arrived = referred.filter((c) => c.arrivedAt).length;
    const closed = referred.filter((c) => c.referralClosedAt).length;
    summary.innerHTML = [
      ["Total Referred", referred.length],
      ["Pending Escort", pendingEscort],
      ["Arrived", arrived],
      ["Closed Referrals", closed]
    ]
      .map(([label, num]) => `<div class="kpi"><p>${label}</p><p class="num">${num}</p></div>`)
      .join("");
  }

  const tbody = document.getElementById("referralTrackingTable");
  if (!tbody) {
    return;
  }

  tbody.innerHTML = referred
    .map((c) => {
      const timeline = c.referralTimeline || [];
      const timelineHtml = timeline.length > 0
        ? timeline
            .slice()
            .sort((a, b) => a.ts.localeCompare(b.ts))
            .map((t) => `<div class="timeline-item"><strong>${t.status}</strong><span>${formatDateTime(t.ts)} | ${t.by}</span></div>`)
            .join("")
        : `<span class="empty">No timeline events.</span>`;

      return `<tr>
        <td>${c.caseId}</td>
        <td>${c.referralFacility || "-"}</td>
        <td>${c.escortStatus || "-"}</td>
        <td>${formatDateTime(c.arrivedAt)}</td>
        <td>${formatDateTime(c.referralClosedAt)}</td>
        <td><div class="timeline">${timelineHtml}</div></td>
      </tr>`;
    })
    .join("") || `<tr><td colspan="6" class="empty">No referral records available.</td></tr>`;
}

function renderReports() {
  const user = getCurrentUser();
  const visibleCases = Array.isArray(getVisibleCases(user)) ? getVisibleCases(user) : [];
  const reportsBeforeTrim = Array.isArray(state.staffReports) ? state.staffReports.length : 0;
  state.staffReports = removeExpiredApprovedReports(Array.isArray(state.staffReports) ? state.staffReports : []);
  state.archiveAccessRequests = Array.isArray(state.archiveAccessRequests) ? state.archiveAccessRequests : [];
  state.assignmentSubmissions = Array.isArray(state.assignmentSubmissions) ? state.assignmentSubmissions : [];
  if (state.staffReports.length !== reportsBeforeTrim) {
    saveState();
  }

  const reportCards = document.getElementById("reportCards");
  const reportsView = document.getElementById("view-reports");
  if (reportsView) {
    const existing = reportsView.querySelector("#nationalIntelligenceBlock");
    const html = renderNationalIntelligence(user);
    if (html) {
      if (existing) {
        existing.outerHTML = html;
      } else {
        reportCards.insertAdjacentHTML("afterend", html);
      }
    } else if (existing) {
      existing.remove();
    }
  }
  const severePending = visibleCases.filter((c) => c.severity === "severe" && c.escalationStatus !== "Approved").length;
  const closed = visibleCases.filter((c) => c.stage === "closed").length;
  const followup = visibleCases.filter((c) => Array.isArray(c.followups) && c.followups.length > 0).length;
  const services = visibleCases.reduce((sum, c) => sum + (Array.isArray(c.support) ? c.support.length : 0), 0);

  reportCards.innerHTML = [
    ["Open Cases", visibleCases.filter((c) => c.stage !== "closed").length],
    ["Severe Pending", severePending],
    ["Cases with Follow-up", followup],
    ["Support Services Logged", services],
    ["Closed Cases", closed]
  ]
    .map(([label, num]) => `<div class="kpi"><p>${label}</p><p class="num">${num}</p></div>`)
    .join("");

  const severityCounts = {
    mild: visibleCases.filter((c) => c.severity === "mild").length,
    moderate: visibleCases.filter((c) => c.severity === "moderate").length,
    severe: visibleCases.filter((c) => c.severity === "severe").length
  };

  const max = Math.max(1, severityCounts.mild, severityCounts.moderate, severityCounts.severe);
  document.getElementById("severityBars").innerHTML = ["mild", "moderate", "severe"]
    .map((level) => {
      const value = severityCounts[level];
      const width = Math.round((value / max) * 100);
      return `<div class="bar-row">
        <strong>${title(level)}</strong>
        <div class="bar ${level}"><span style="width:${width}%"></span></div>
        <span>${value}</span>
      </div>`;
    })
    .join("");

  const canManage = canManageUsers(user);
  const canApprove = canApproveStaffReports(user);
  const canViewStaffSubmissions = canApproveStaffReports(user);
  const generateCaseReportCase = document.getElementById("generateCaseReportCase");
  if (generateCaseReportCase) {
    const visibleCaseOptions = getVisibleCases(user)
      .slice()
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
    const previousValue = String(generateCaseReportCase.value || "");
    generateCaseReportCase.innerHTML = `<option value="">Select case</option>` + visibleCaseOptions
      .map((c) => `<option value="${c.caseId}">${c.caseId} | ${c.county} | ${title(c.stage)}</option>`)
      .join("");
    if (previousValue && visibleCaseOptions.some((c) => c.caseId === previousValue)) {
      generateCaseReportCase.value = previousValue;
    }
  }
  const adminFeatureMenu = document.getElementById("adminFeatureMenu");
  const adminStaffReportsSection = document.getElementById("adminStaffReportsSection");
  const reportArchiveSection = document.getElementById("reportArchiveSection");
  const adminActivitySection = document.getElementById("adminActivitySection");
  const adminAssignmentsSection = document.getElementById("adminAssignmentsSection");
  const adminMenuUser = !!user && ["maxwel.papai", "steve.wafula"].includes(String(user.username || "").trim().toLowerCase());

  if (adminFeatureMenu) {
    if (adminMenuUser) {
      const options = [
        { key: "staffReports", label: "Staff Reports" },
        { key: "twofaDirectory", label: "2FA Email Directory" },
        { key: "activity", label: "Recent Case Activity" },
        { key: "assignments", label: "Assignments" }
      ];
      if (!options.some((o) => o.key === adminFeatureView)) {
        adminFeatureView = "staffReports";
      }
      adminFeatureMenu.hidden = false;
      adminFeatureMenu.innerHTML = options
        .map((o) => `<button class="tab ${adminFeatureView === o.key ? "active" : ""}" type="button" data-admin-view="${o.key}">${o.label}</button>`)
        .join("");
      adminFeatureMenu.querySelectorAll("[data-admin-view]").forEach((button) => {
        button.addEventListener("click", () => {
          adminFeatureView = String(button.getAttribute("data-admin-view") || "staffReports");
          renderApp();
        });
      });
    } else {
      adminFeatureMenu.hidden = true;
      adminFeatureMenu.innerHTML = "";
    }
  }

  if (adminMenuUser) {
    if (adminStaffReportsSection) adminStaffReportsSection.hidden = adminFeatureView !== "staffReports";
    if (adminActivitySection) adminActivitySection.hidden = adminFeatureView !== "activity";
    if (adminAssignmentsSection) adminAssignmentsSection.hidden = adminFeatureView !== "assignments";
  } else {
    if (adminStaffReportsSection) adminStaffReportsSection.hidden = false;
    if (adminActivitySection) adminActivitySection.hidden = false;
    if (adminAssignmentsSection) adminAssignmentsSection.hidden = false;
  }
  const staffReportsSeeMoreBtn = document.getElementById("staffReportsSeeMore");
  const reportTable = document.getElementById("staffReportTable");
  if (reportTable) {
    if (!canViewStaffSubmissions) {
      reportTable.innerHTML = `<tr><td colspan="7" class="empty">Submitted reports are visible only to Maxwel Papai and Prof Susannah.</td></tr>`;
      if (staffReportsSeeMoreBtn) {
        staffReportsSeeMoreBtn.hidden = true;
      }
    } else {
    const sortedReports = state.staffReports
      .filter((r) => !r.deletedAt && !r.archivedAt)
      .slice()
      .sort((a, b) => String(b.submittedAt || "").localeCompare(String(a.submittedAt || "")))
    const pendingReports = sortedReports.filter((r) => String(r.status || "") !== "Approved");
    const approvedReports = sortedReports.filter((r) => String(r.status || "") === "Approved");
    const showApproved = staffReportsSeeMoreBtn?.dataset.expanded === "1";
    const displayReports = showApproved ? [...pendingReports, ...approvedReports] : pendingReports;

    if (staffReportsSeeMoreBtn) {
      staffReportsSeeMoreBtn.hidden = approvedReports.length === 0;
      staffReportsSeeMoreBtn.textContent = showApproved ? "Hide Approved" : "See More (Approved)";
      staffReportsSeeMoreBtn.onclick = () => {
        staffReportsSeeMoreBtn.dataset.expanded = showApproved ? "0" : "1";
        renderApp();
      };
    }

      reportTable.innerHTML = displayReports
      .map((r) => {
        const action = canApprove && r.status === "Pending"
          ? `<button class="btn ghost" data-action="approve-report" data-report="${r.id}">Approve</button>`
          : canApprove && r.status === "Approved"
            ? `<button class="btn danger" data-action="archive-report" data-report="${r.id}">Archive</button>`
            : "-";
        return `<tr>
          <td>${r.id}</td>
          <td>${r.title}</td>
          <td>${r.submittedBy}</td>
          <td>${r.status}</td>
          <td>${formatDateTime(r.submittedAt)}</td>
          <td>${r.approvedBy || "-"}</td>
          <td>${r.caseId || "-"}</td>
          <td>${action}</td>
        </tr>`;
      })
      .join("") || `<tr><td colspan="8" class="empty">No pending staff reports.</td></tr>`;

    reportTable.querySelectorAll("[data-action='approve-report']").forEach((button) => {
      button.addEventListener("click", () => {
        const report = state.staffReports.find((item) => item.id === button.dataset.report);
        if (!report || !canApproveStaffReports(getCurrentUser())) {
          return;
        }
        report.status = "Approved";
        report.approvedBy = getCurrentUser().name;
        report.approvedAt = nowISO();
        report.updatedAt = report.approvedAt;
        if (report.generatedFromCase) {
          report.archivedAt = report.approvedAt;
          report.archivedBy = getCurrentUser().name;
        } else {
          report.expiresAt = addDaysISO(report.approvedAt, 5);
        }
        notifyUserByUsername(
          report.submittedByUsername,
          `Your report ${report.id} was approved by ${getCurrentUser().name}.`
        );
        addActivity("REPORT", `Staff report approved: ${report.id}`, getCurrentUser().name);
        saveState();
        if (isSyncEnabled()) {
          pushToServer().catch(() => {
            // Poll sync will retry.
          });
        }
        renderApp();
      });
    });

    reportTable.querySelectorAll("[data-action='archive-report']").forEach((button) => {
      button.addEventListener("click", () => {
        const reportId = String(button.dataset.report || "");
        const current = getCurrentUser();
        if (!reportId || !canApproveStaffReports(current)) {
          return;
        }
        const report = state.staffReports.find((item) => item.id === reportId);
        if (!report) {
          return;
        }
        report.archivedAt = nowISO();
        report.archivedBy = current.name;
        report.updatedAt = report.archivedAt;
        addActivity("REPORT", `Approved report archived: ${reportId}`, current.name);
        saveState();
        if (isSyncEnabled()) {
          pushToServer().catch(() => {
            // Poll sync will retry.
          });
        }
        renderApp();
      });
    });
    }
  }

  const assignmentTable = document.getElementById("assignmentTable");
  if (assignmentTable) {
    if (!canViewStaffSubmissions) {
      assignmentTable.innerHTML = `<tr><td colspan="8" class="empty">Submitted assignments are visible only to Maxwel Papai and Prof Susannah.</td></tr>`;
    } else {
    assignmentTable.innerHTML = state.assignmentSubmissions
      .filter((a) => !a.deletedAt)
      .slice()
      .sort((a, b) => String(b.submittedAt || "").localeCompare(String(a.submittedAt || "")))
      .map((a) => {
        const approveAction = canApprove
          && a.status === "Pending"
          ? `<button class="btn ghost" data-action="approve-assignment" data-assignment="${a.id}">Approve</button>`
          : canManage && String(user.username || "").toLowerCase() === "maxwel.papai" && a.status === "Approved"
            ? `<button class="btn danger" data-action="delete-assignment" data-assignment="${a.id}">Delete</button>`
            : "-";
        return `<tr>
          <td>${a.id}</td>
          <td>${a.title}${a.caseId ? ` (${a.caseId})` : ""}</td>
          <td>${a.submittedBy}</td>
          <td>${a.status}</td>
          <td>${formatDateTime(a.submittedAt)}</td>
          <td>${a.approvedBy || "-"}</td>
          <td>${a.fileData
            ? `<a href="${a.fileData}" download="${a.fileName || "assignment.pdf"}">Download PDF</a>`
            : a.fileDataStripped
              ? `<span class="cloud-badge">File stored in cloud</span>`
              : "-"}</td>
          <td>${approveAction}</td>
        </tr>`;
      })
      .join("") || `<tr><td colspan="8" class="empty">No assignments submitted.</td></tr>`;

    assignmentTable.querySelectorAll("[data-action='approve-assignment']").forEach((button) => {
      button.addEventListener("click", () => {
        const assignment = state.assignmentSubmissions.find((item) => item.id === button.dataset.assignment);
        if (!assignment || !canApproveStaffReports(getCurrentUser())) {
          return;
        }
        assignment.status = "Approved";
        assignment.approvedBy = getCurrentUser().name;
        assignment.approvedAt = nowISO();
        assignment.updatedAt = assignment.approvedAt;
        notifyUserByUsername(
          assignment.submittedByUsername,
          `Your assignment ${assignment.id} was approved by ${getCurrentUser().name}.`
        );
        addActivity("ASSIGNMENT", `Assignment approved: ${assignment.id}`, getCurrentUser().name);
        saveState();
        if (isSyncEnabled()) {
          pushToServer().catch(() => {
            // Poll sync will retry.
          });
        }
        renderApp();
      });
    });

    assignmentTable.querySelectorAll("[data-action='delete-assignment']").forEach((button) => {
      button.addEventListener("click", () => {
        const assignmentId = String(button.dataset.assignment || "");
        const current = getCurrentUser();
        if (!assignmentId || String(current?.username || "").toLowerCase() !== "maxwel.papai") {
          return;
        }
        const assignment = state.assignmentSubmissions.find((item) => item.id === assignmentId);
        if (!assignment) {
          return;
        }
        assignment.deletedAt = nowISO();
        assignment.updatedAt = assignment.deletedAt;
        addActivity("ASSIGNMENT", `Approved assignment deleted: ${assignmentId}`, current.name);
        saveState();
        if (isSyncEnabled()) {
          pushToServer().catch(() => {
            // Poll sync will retry.
          });
        }
        renderApp();
      });
    });
    }
  }

  const adminSection = document.getElementById("userAdminSection");
  if (adminSection) {
    if (adminMenuUser) {
      adminSection.hidden = adminFeatureView !== "twofaDirectory";
    } else {
      adminSection.hidden = !canManage;
    }
  }

  const resetUserSelect = document.getElementById("passwordResetUser");
  if (resetUserSelect && canManage) {
    const adminUser = getCurrentUser();
    resetUserSelect.innerHTML = `<option value="">Select user</option>` + state.users
      .filter((u) => u.id !== adminUser.id)
      .map((u) => `<option value="${u.id}">${u.name} (${u.username})</option>`)
      .join("");
  }

  const userEmailTable = document.getElementById("userEmailTable");
  if (userEmailTable && canManage) {
    userEmailTable.innerHTML = state.users
      .slice()
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")))
      .map((u) => `<tr>
        <td>${u.name}</td>
        <td>${u.username}</td>
        <td><input type="email" data-email-user="${u.id}" value="${String(u.email || "")}" /></td>
        <td>${u.twoFactorLocked ? "Locked" : "Active"}</td>
        <td>
          <button class="btn ghost" type="button" data-action="save-user-email" data-user="${u.id}">Save Email</button>
          <button class="btn ghost" type="button" data-action="unlock-2fa" data-user="${u.id}" ${u.twoFactorLocked ? "" : "disabled"}>Unlock 2FA</button>
        </td>
      </tr>`)
      .join("");

    userEmailTable.querySelectorAll("[data-action='save-user-email']").forEach((button) => {
      button.addEventListener("click", () => {
        const current = getCurrentUser();
        if (!canManageUsers(current)) {
          return;
        }
        const userId = String(button.dataset.user || "");
        const input = userEmailTable.querySelector(`[data-email-user='${userId}']`);
        if (!(input instanceof HTMLInputElement)) {
          return;
        }
        const email = String(input.value || "").trim().toLowerCase();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          alert("Enter a valid email address.");
          return;
        }
        const target = state.users.find((u) => u.id === userId);
        if (!target) {
          return;
        }
        target.email = email;
        addActivity("USER", `2FA email updated for ${target.username}`, current.name);
        saveState();
        renderApp();
      });
    });

    userEmailTable.querySelectorAll("[data-action='unlock-2fa']").forEach((button) => {
      button.addEventListener("click", () => {
        const current = getCurrentUser();
        if (!canManageUsers(current)) {
          return;
        }
        const userId = String(button.dataset.user || "");
        const target = state.users.find((u) => u.id === userId);
        if (!target) {
          return;
        }
        target.twoFactorLocked = false;
        addActivity("USER", `2FA unlocked for ${target.username}`, current.name);
        saveState();
        renderApp();
      });
    });
  }

  const activityTable = document.getElementById("activityTable");
  const activitySeeMoreBtn = document.getElementById("activitySeeMore");
  const activityNote = document.getElementById("activityRestrictedNote");
  if (reportArchiveSection) {
    const canViewArchive = canAccessReportArchive(user);
    const archiveStatus = getArchiveAccessStatus(user);
    const archiveRequestPanel = document.getElementById("archiveRequestPanel");
    const archiveAccessNote = document.getElementById("archiveAccessNote");
    const requestArchiveAccessBtn = document.getElementById("requestArchiveAccessBtn");
    const archiveRequestAdminPanel = document.getElementById("archiveRequestAdminPanel");
    const archiveRequestTable = document.getElementById("archiveRequestTable");
    const archivedReportTable = document.getElementById("archivedReportTable");

    reportArchiveSection.hidden = false;
    if (archiveRequestPanel) {
      archiveRequestPanel.hidden = canApprove;
    }
    if (archiveAccessNote) {
      archiveAccessNote.textContent = canViewArchive
        ? "Archive access granted."
        : archiveStatus === "Pending"
          ? "Your archive access request is pending approval."
          : archiveStatus === "Expired"
            ? "Your archive access has expired after 20 minutes. Request access again if needed."
          : archiveStatus === "Denied"
            ? "Your archive access request was denied. You can request again."
            : "Archived reports are restricted. Request permission to access them.";
    }
    if (requestArchiveAccessBtn) {
      requestArchiveAccessBtn.hidden = canApprove || archiveStatus === "Pending";
      requestArchiveAccessBtn.onclick = () => {
        const current = getCurrentUser();
        const purposeInput = document.getElementById("archiveRequestPurpose");
        const detailsInput = document.getElementById("archiveRequestDetails");
        if (!current) {
          return;
        }
        const requestedPurpose = String(purposeInput?.value || "").trim();
        const requestedDetails = String(detailsInput?.value || "").trim();
        if (!requestedPurpose || !requestedDetails) {
          return;
        }
        state.archiveAccessRequests.push({
          id: `ARC-${String(Date.now()).slice(-6)}`,
          requestedBy: current.name,
          requestedByUsername: current.username,
          requestedPurpose,
          requestedDetails,
          grantedScope: "",
          grantedCounty: "",
          status: "Pending",
          requestedAt: nowISO(),
          updatedAt: nowISO(),
          resolvedBy: "",
          expiresAt: ""
        });
        notifyUserByUsername("maxwel.papai", `${current.name} requested access to archived staff reports.`);
        notifyUserByUsername("susannah.leppanen", `${current.name} requested access to archived staff reports.`);
        addActivity("REPORT", `Archive access requested by ${current.username}`, current.name);
        if (detailsInput) detailsInput.value = "";
        if (purposeInput) purposeInput.value = "";
        saveState();
        renderApp();
      };
    }

    if (archiveRequestAdminPanel) {
      archiveRequestAdminPanel.hidden = !canApprove;
    }
    if (archiveRequestTable && canApprove) {
      const requests = (state.archiveAccessRequests || [])
        .slice()
        .sort((a, b) => String(b.requestedAt || "").localeCompare(String(a.requestedAt || "")));
      archiveRequestTable.innerHTML = requests
        .map((item) => {
          const reviewRow = item.status === "Pending" && archiveRequestReviewId === item.id
            ? `<tr class="folder-row">
                <td colspan="9">
                  <div class="form-grid">
                    <label>Sharing Scope
                      <select data-archive-scope="${item.id}">
                        <option value="specific">Share Exact Requested Information</option>
                        <option value="folder">Share County Folder</option>
                      </select>
                    </label>
                    <label>County To Share
                      <input data-archive-county="${item.id}" value="${escapeAttr(item.grantedCounty || "")}" placeholder="e.g. Nairobi County" />
                    </label>
                    <button class="btn primary" type="button" data-action="confirm-archive-review" data-archive-request="${item.id}">Approve Request</button>
                  </div>
                </td>
              </tr>`
            : "";
          return `<tr>
          <td>${item.id}</td>
          <td>${item.requestedBy}</td>
          <td>${item.requestedPurpose || "-"}</td>
          <td>${item.requestedDetails || "-"}</td>
          <td>${item.status}</td>
          <td>${formatDateTime(item.requestedAt)}</td>
          <td>${formatDateTime(item.expiresAt)}</td>
          <td>${item.resolvedBy || "-"}</td>
          <td>${item.status === "Pending" ? `<button class="btn ghost" type="button" data-action="review-archive-access" data-archive-request="${item.id}">Review</button> <button class="btn danger" type="button" data-action="deny-archive-access" data-archive-request="${item.id}">Deny</button>` : "-"}</td>
        </tr>${reviewRow}`;
        })
        .join("") || `<tr><td colspan="9" class="empty">No archive access requests.</td></tr>`;

      archiveRequestTable.querySelectorAll("[data-action='review-archive-access']").forEach((button) => {
        button.addEventListener("click", () => {
          archiveRequestReviewId = String(button.getAttribute("data-archive-request") || "");
          renderApp();
        });
      });

      archiveRequestTable.querySelectorAll("[data-action='confirm-archive-review']").forEach((button) => {
        button.addEventListener("click", () => {
          const item = state.archiveAccessRequests.find((req) => req.id === button.getAttribute("data-archive-request"));
          const current = getCurrentUser();
          if (!item || !canApproveStaffReports(current)) {
            return;
          }
          const scopeInput = archiveRequestTable.querySelector(`[data-archive-scope='${item.id}']`);
          const countyInput = archiveRequestTable.querySelector(`[data-archive-county='${item.id}']`);
          item.grantedScope = String(scopeInput?.value || "specific");
          item.grantedCounty = normalizeCounty(String(countyInput?.value || "").trim());
          item.status = "Approved";
          item.resolvedBy = current.name;
          item.updatedAt = nowISO();
          item.expiresAt = new Date(Date.now() + 20 * 60 * 1000).toISOString();
          archiveRequestReviewId = "";
          notifyUserByUsername(item.requestedByUsername, `Your archive access request was approved by ${current.name} for 20 minutes.`);
          saveState();
          renderApp();
        });
      });

      archiveRequestTable.querySelectorAll("[data-action='deny-archive-access']").forEach((button) => {
        button.addEventListener("click", () => {
          const item = state.archiveAccessRequests.find((req) => req.id === button.getAttribute("data-archive-request"));
          const current = getCurrentUser();
          if (!item || !canApproveStaffReports(current)) {
            return;
          }
          item.status = "Denied";
          item.resolvedBy = current.name;
          item.updatedAt = nowISO();
          archiveRequestReviewId = "";
          notifyUserByUsername(item.requestedByUsername, `Your request to access archived staff reports was denied by ${current.name}.`);
          saveState();
          renderApp();
        });
      });
    }

    if (archivedReportTable) {
      if (!canViewArchive && !canApprove) {
        archivedReportTable.innerHTML = `<tr><td colspan="8" class="empty">Request permission to access archived reports.</td></tr>`;
      } else {
        const archiveGrant = getActiveArchiveGrant(user);
        let archivedReports = (state.staffReports || [])
          .filter((item) => item.archivedAt)
          .slice();
        let caseRecords = (state.cases || [])
          .slice()
          .map((record) => ({
            id: record.caseId,
            type: "Case Record",
            title: `Client Record ${record.caseId}`,
            submittedBy: record.source || "System",
            status: title(record.stage),
            updatedAt: record.updatedAt,
            archivedAt: record.createdAt || record.registeredAt || record.updatedAt,
            archivedBy: "System",
            countyOrigin: normalizeCounty(String(record.county || "National")),
            caseSnapshot: buildCaseArchiveSnapshot(record)
          }));
        if (!canApprove && archiveGrant) {
          archivedReports = archivedReports.filter((item) => {
            const countyMatches = !archiveGrant.grantedCounty || getReportOriginCounty(item) === archiveGrant.grantedCounty;
            if (archiveGrant.grantedScope === "folder") {
              return countyMatches;
            }
            const haystack = [
              item.id,
              item.title,
              item.details,
              item.caseId,
              item.caseSnapshot?.caseId,
              item.caseSnapshot?.clientName,
              item.caseSnapshot?.county,
              item.caseSnapshot?.facility,
              item.caseSnapshot?.location
            ]
              .map((value) => String(value || "").toLowerCase())
              .join(" ");
            return countyMatches && haystack.includes(String(archiveGrant.requestedDetails || "").trim().toLowerCase());
          });
          caseRecords = caseRecords.filter((item) => {
            const countyMatches = !archiveGrant.grantedCounty || getReportOriginCounty(item) === archiveGrant.grantedCounty;
            if (archiveGrant.grantedScope === "folder") {
              return countyMatches;
            }
            const haystack = [
              item.id,
              item.title,
              item.caseSnapshot?.caseId,
              item.caseSnapshot?.clientName,
              item.caseSnapshot?.county,
              item.caseSnapshot?.facility,
              item.caseSnapshot?.location,
              item.caseSnapshot?.caregiver,
              item.caseSnapshot?.source
            ]
              .map((value) => String(value || "").toLowerCase())
              .join(" ");
            return countyMatches && haystack.includes(String(archiveGrant.requestedDetails || "").trim().toLowerCase());
          });
        }
        const byCounty = new Map();
        [...caseRecords, ...archivedReports].forEach((item) => {
          const county = getReportOriginCounty(item) || "Unassigned";
          if (!byCounty.has(county)) {
            byCounty.set(county, []);
          }
          byCounty.get(county).push(item);
        });
        const countyBlocks = Array.from(byCounty.entries())
          .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
          .map(([county, reports]) => {
            const isFolderOpen = canApprove ? !!archiveFolderOpenState[county] : true;
            const rows = reports
              .slice()
              .sort((a, b) => getReportArchiveSortTime(b).localeCompare(getReportArchiveSortTime(a)))
              .map((item) => {
                const snapshot = item.caseSnapshot;
                const details = snapshot
                  ? `${snapshot.caseId} | ${snapshot.clientName || "Client hidden"} | ${snapshot.county} | ${snapshot.facility || "-"} | ${title(snapshot.stage)} | ${title(snapshot.severity)} | ${snapshot.location || "-"}`
                  : item.caseId
                    ? `${item.caseId} | No stored case snapshot`
                    : "General report";
                return `<tr>
                  <td>${item.id}</td>
                  <td>${item.type || (item.generatedFromCase ? "Generated Case Report" : "Staff Report")}</td>
                  <td>${item.title}</td>
                  <td>${item.submittedBy}</td>
                  <td>${item.status}</td>
                  <td>${formatDateTime(item.archivedAt || item.updatedAt || item.submittedAt)}</td>
                  <td>${item.archivedBy || "-"}</td>
                  <td>${details}</td>
                </tr>`;
              })
              .join("");
            return `<tr class="folder-row"><td colspan="8"><button type="button" class="btn ghost" data-archive-folder="${county}"><strong>${county}</strong></button></td></tr>${isFolderOpen ? rows : ""}`;
          })
          .join("");
        archivedReportTable.innerHTML = countyBlocks || `<tr><td colspan="8" class="empty">No archived reports.</td></tr>`;
        if (canApprove) {
          archivedReportTable.querySelectorAll("[data-archive-folder]").forEach((button) => {
            button.addEventListener("click", () => {
              const county = String(button.getAttribute("data-archive-folder") || "");
              archiveFolderOpenState[county] = !archiveFolderOpenState[county];
              renderApp();
            });
          });
        }
      }
    }
  }

  if (!canManage) {
    if (activityTable) {
      activityTable.innerHTML = `<tr><td colspan="5" class="empty">Restricted.</td></tr>`;
    }
    if (activityNote) {
      activityNote.hidden = false;
    }
    if (activitySeeMoreBtn) {
      activitySeeMoreBtn.hidden = true;
    }
    if (userEmailTable) {
      userEmailTable.innerHTML = `<tr><td colspan="5" class="empty">Restricted.</td></tr>`;
    }
    return;
  }

  if (activityNote) {
    activityNote.hidden = true;
  }

  if (activityTable) {
    const sortedActivity = state.activity
      .slice()
      .sort((a, b) => b.ts.localeCompare(a.ts))
    const showAll = activitySeeMoreBtn?.dataset.expanded === "1";
    const visibleActivity = showAll ? sortedActivity : sortedActivity.slice(0, 5);
    if (activitySeeMoreBtn) {
      activitySeeMoreBtn.hidden = sortedActivity.length <= 5;
      activitySeeMoreBtn.textContent = showAll ? "Show Less" : "See More";
      activitySeeMoreBtn.onclick = () => {
        activitySeeMoreBtn.dataset.expanded = showAll ? "0" : "1";
        renderApp();
      };
    }
    activityTable.innerHTML = visibleActivity
      .map((entry) => `<tr><td>${formatDateTime(entry.ts)}</td><td>${entry.caseId}</td><td>${entry.action}</td><td>${entry.user}</td><td>${entry.location || "-"}</td></tr>`)
      .join("") || `<tr><td colspan="5" class="empty">No activity yet.</td></tr>`;
  }

}

function handleLogin(event) {
  event.preventDefault();
  if (pendingTwoFactor) {
    handleVerifyTwoFactor();
    return;
  }
  const formData = new FormData(loginForm);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "").trim();
  const captchaValue = String(formData.get("captchaAnswer") || "").trim();

  if (failedLoginAttempts > 0) {
    if (!captchaExpected || captchaValue === "" || Number(captchaValue) !== captchaExpected) {
      loginError.textContent = "Captcha failed. Please solve the security check.";
      loginError.hidden = false;
      if (loginSuccess) loginSuccess.hidden = true;
      createCaptcha();
      return;
    }
  }

  const user = state.users.find((item) => item.username === username);
  if (user && user.active === false) {
    loginError.hidden = false;
    loginError.textContent = "Your account is deactivated. Contact system administrator.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  const validPassword = !!user && itemPasswordMatches(user, password);
  if (!validPassword) {
    failedLoginAttempts += 1;
    ensureCaptchaEnabled();
    loginError.hidden = false;
    loginError.textContent = "Invalid username or password.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }

  const registeredEmail = String(user.email || "").trim().toLowerCase();
  if (!registeredEmail) {
    failedLoginAttempts += 1;
    ensureCaptchaEnabled();
    loginError.hidden = false;
    loginError.textContent = "Your account has no 2FA email configured. Contact Maxwel or Steve.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  if (user.twoFactorLocked) {
    if (canManageUsers(user)) {
      user.twoFactorLocked = false;
      addActivity("USER", `2FA auto-unlocked for ${user.username}`, "System");
      saveState();
    } else {
    loginError.hidden = false;
    loginError.textContent = "2FA is locked for this account. Contact Maxwel Papai or Steve Wafula for reset.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
    }
  }

  failedLoginAttempts = 0;
  captchaExpected = null;
  if (captchaWrap) captchaWrap.hidden = true;
  if (captchaAnswer) captchaAnswer.value = "";
  loginError.hidden = true;
  if (loginSuccess) loginSuccess.hidden = true;
  beginTwoFactorChallenge(user);
}

function itemPasswordMatches(user, typedPassword) {
  return String(user.password || "") === String(typedPassword || "");
}

function handleLogout() {
  state.sessionUserId = null;
  pendingTwoFactor = null;
  setTwoFactorMode(false);
  saveState();
  renderApp();
}

async function beginTwoFactorChallenge(user) {
  if (user.twoFactorLocked) {
    loginError.hidden = false;
    loginError.textContent = "2FA is locked for this account. Contact Maxwel Papai or Steve Wafula for reset.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }

  const code = generateTwoFactorCode();
  pendingTwoFactor = {
    userId: user.id,
    code,
    email: String(user.email || "").trim().toLowerCase(),
    expiresAt: Date.now() + 10 * 60 * 1000,
    attempts: 0,
    requestCount: 1
  };
  persistPendingTwoFactor();

  setTwoFactorMode(true, pendingTwoFactor.email);
  loginError.hidden = true;
  if (loginSuccess) loginSuccess.hidden = true;

  const sent = await sendTwoFactorCodeEmail(user, code);
  if (!sent.ok) {
    pendingTwoFactor = null;
    persistPendingTwoFactor();
    setTwoFactorMode(false);
    loginError.hidden = false;
    loginError.textContent = sent.message || "Unable to send verification code.";
    if (loginSuccess) loginSuccess.hidden = true;
  }
}

function generateTwoFactorCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function setTwoFactorMode(enabled, email) {
  if (loginPrimaryFields) {
    loginPrimaryFields.hidden = enabled;
  }
  if (twoFactorWrap) {
    twoFactorWrap.hidden = !enabled;
  }
  if (loginSubmitBtn) {
    loginSubmitBtn.hidden = enabled;
  }
  if (twoFactorEmailInput && enabled && !twoFactorEmailInput.value) {
    twoFactorEmailInput.value = "";
    twoFactorEmailInput.placeholder = email ? maskEmailProvider(email) : "........@gmail.com";
  }
  if (twoFactorCodeInput && !enabled) {
    twoFactorCodeInput.value = "";
  }
  if (twoFactorEmailInput && !enabled) {
    twoFactorEmailInput.value = "";
  }
}

async function handleVerifyTwoFactor() {
  if (!pendingTwoFactor) {
    loginError.hidden = false;
    loginError.textContent = "No verification session found. Sign in again.";
    if (loginSuccess) loginSuccess.hidden = true;
    setTwoFactorMode(false);
    return;
  }

  const enteredCode = String(twoFactorCodeInput?.value || "").trim();
  const enteredEmail = String(twoFactorEmailInput?.value || "").trim().toLowerCase();
  if (!/^\d{4}$/.test(enteredCode)) {
    loginError.hidden = false;
    loginError.textContent = "Enter the 4-digit verification code sent to your email.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  if (!enteredEmail || enteredEmail !== pendingTwoFactor.email) {
    loginError.hidden = false;
    loginError.textContent = "2FA email does not match your registered account email.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }

  if (Date.now() > pendingTwoFactor.expiresAt) {
    pendingTwoFactor = null;
    persistPendingTwoFactor();
    setTwoFactorMode(false);
    loginError.hidden = false;
    loginError.textContent = "2FA code expired. Sign in again to receive a new code.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }

  if (enteredCode !== pendingTwoFactor.code) {
    pendingTwoFactor.attempts += 1;
    loginError.hidden = false;
    loginError.textContent = "Invalid verification code.";
    if (loginSuccess) loginSuccess.hidden = true;
    if (pendingTwoFactor.attempts >= 5) {
      pendingTwoFactor = null;
      persistPendingTwoFactor();
      setTwoFactorMode(false);
      loginError.textContent = "Too many failed attempts. Sign in again.";
    }
    return;
  }

  const user = state.users.find((u) => u.id === pendingTwoFactor.userId);
  if (!user) {
    pendingTwoFactor = null;
    setTwoFactorMode(false);
    loginError.hidden = false;
    loginError.textContent = "Account not found. Try signing in again.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }

  state.sessionUserId = user.id;
  pendingTwoFactor = null;
  persistPendingTwoFactor();
  loginError.hidden = true;
  postLoginSuccessMessage = "Verification successful.";
  saveState();
  if (loginSuccess) {
    loginSuccess.textContent = "Login successful.";
    loginSuccess.hidden = false;
  }
  setTwoFactorMode(false);
  setTimeout(() => {
    renderApp();
    loginForm.reset();
    if (loginSuccess) loginSuccess.hidden = true;
  }, 320);
}

async function handleResendTwoFactor() {
  if (!pendingTwoFactor) {
    loginError.hidden = false;
    loginError.textContent = "No verification session found. Sign in again.";
    if (loginSuccess) loginSuccess.hidden = true;
    setTwoFactorMode(false);
    return;
  }
  const user = state.users.find((u) => u.id === pendingTwoFactor.userId);
  if (!user) {
    pendingTwoFactor = null;
    persistPendingTwoFactor();
    setTwoFactorMode(false);
    loginError.hidden = false;
    loginError.textContent = "Account not found. Sign in again.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  const enteredEmail = String(twoFactorEmailInput?.value || "").trim().toLowerCase();
  if (!enteredEmail || enteredEmail !== pendingTwoFactor.email) {
    loginError.hidden = false;
    loginError.textContent = "Enter your registered email before requesting another OTP.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  if (user.twoFactorLocked) {
    pendingTwoFactor = null;
    persistPendingTwoFactor();
    setTwoFactorMode(false);
    loginError.hidden = false;
    loginError.textContent = "2FA is locked for this account. Contact Maxwel Papai or Steve Wafula for reset.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  const nextRequestCount = Number(pendingTwoFactor.requestCount || 1) + 1;
  if (nextRequestCount > MAX_OTP_REQUESTS_PER_ATTEMPT) {
    user.twoFactorLocked = true;
    pendingTwoFactor = null;
    persistPendingTwoFactor();
    setTwoFactorMode(false);
    addActivity("USER", `2FA locked after OTP request limit for ${user.username}`, "System");
    saveState();
    loginError.hidden = false;
    loginError.textContent = "OTP request limit reached (4). Contact Maxwel Papai or Steve Wafula for reset.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  const code = generateTwoFactorCode();
  pendingTwoFactor.code = code;
  pendingTwoFactor.expiresAt = Date.now() + 10 * 60 * 1000;
  pendingTwoFactor.attempts = 0;
  pendingTwoFactor.requestCount = nextRequestCount;
  persistPendingTwoFactor();
  const sent = await sendTwoFactorCodeEmail(user, code);
  if (!sent.ok) {
    loginError.hidden = false;
    loginError.textContent = sent.message || "Unable to resend verification code.";
    if (loginSuccess) loginSuccess.hidden = true;
    return;
  }
  loginError.hidden = true;
  if (loginSuccess) loginSuccess.hidden = true;
}

function handleCancelTwoFactor() {
  pendingTwoFactor = null;
  persistPendingTwoFactor();
  setTwoFactorMode(false);
  loginError.hidden = true;
  if (loginSuccess) loginSuccess.hidden = true;
}

function toggleHelpMenu(menu) {
  if (!menu) {
    return;
  }
  menu.hidden = !menu.hidden;
}

function toggleProfileMenu() {
  if (!profileMenu) {
    return;
  }
  profileMenu.hidden = !profileMenu.hidden;
}

function openHelpContact(contact) {
  const key = String(contact || "").toLowerCase();
  if (key === "steve") {
    openWhatsAppHelpSteve();
    return;
  }
  openWhatsAppHelp();
}

function openWhatsAppHelp() {
  const url = makeWhatsAppUrl("254708607922", "Am Max how may i help?");
  const opened = window.open(url, "_blank", "noopener");
  if (!opened) {
    window.location.href = url;
  }
}

function openWhatsAppHelpSteve() {
  const url = makeWhatsAppUrl("254700748909", "hello am steve how can i help");
  const opened = window.open(url, "_blank", "noopener");
  if (!opened) {
    window.location.href = url;
  }
}

function makeWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function readScreeningFromForm(formData) {
  return {
    communication: Number(formData.get("screenComm") || 0),
    behavior: Number(formData.get("screenBehavior") || 0),
    function: Number(formData.get("screenFunction") || 0),
    caregiver: Number(formData.get("screenCaregiver") || 0)
  };
}

function totalScreeningScore(screening) {
  const values = [
    Number(screening?.communication || 0),
    Number(screening?.behavior || 0),
    Number(screening?.function || 0),
    Number(screening?.caregiver || 0)
  ];
  if (values.some((n) => !Number.isFinite(n) || n < 0 || n > 3)) {
    return 0;
  }
  return values.reduce((sum, n) => sum + n, 0);
}

function calculateAgeFromDob(dateOfBirth) {
  const dob = new Date(String(dateOfBirth || ""));
  if (Number.isNaN(dob.getTime())) {
    return NaN;
  }
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDelta = today.getMonth() - dob.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

function deriveSeverityFromComposite(screeningScore, clinicalScore) {
  const composite = Number(screeningScore || 0) + Number(clinicalScore || 0);
  if (composite >= 12) {
    return "severe";
  }
  if (composite >= 7) {
    return "moderate";
  }
  return "mild";
}

function recommendationForSeverity(severity) {
  if (severity === "mild") {
    return "Community Support";
  }
  if (severity === "moderate") {
    return "Structured Intervention";
  }
  return "Escalation Triggered - Direct External Referral";
}

function riskLabel(score) {
  const n = Number(score || 0);
  if (n >= 3) return "High Risk";
  if (n === 2) return "Moderate Risk";
  if (n === 1) return "Mild Risk";
  return "Normal";
}

function buildScreeningInsights(screening) {
  const communication = Number(screening?.communication || 0);
  const social = Number(screening?.behavior || 0);
  const motor = Number(screening?.function || 0);

  let condition = "other";
  let recommendation = "Continue developmental milestone monitoring";
  if (communication >= 2 && social >= 2) {
    condition = "autism";
    recommendation = "Refer for Autism Assessment";
  } else if (communication >= 2) {
    condition = "speech";
    recommendation = "Refer for Speech Development Assessment";
  } else if (social >= 2 && motor <= 1) {
    condition = "adhd";
    recommendation = "Refer for Behavioral/ADHD Clinical Assessment";
  }

  return {
    communicationRisk: riskLabel(communication),
    socialRisk: riskLabel(social),
    motorRisk: riskLabel(motor),
    condition,
    recommendation
  };
}

function inferCondition(caseRecord) {
  const explicit = String(caseRecord?.probableCondition || "").trim().toLowerCase();
  if (["autism", "adhd", "speech", "other"].includes(explicit)) {
    return explicit;
  }
  const recommendation = String(caseRecord?.recommendation || "").toLowerCase();
  const notes = String(caseRecord?.notes || "").toLowerCase();
  const blob = `${recommendation} ${notes}`;
  if (blob.includes("autism")) return "autism";
  if (blob.includes("adhd")) return "adhd";
  if (blob.includes("speech")) return "speech";
  return "other";
}

function maskEmailProvider(email) {
  const normalized = String(email || "").trim().toLowerCase();
  const at = normalized.indexOf("@");
  if (at < 0) {
    return "........@gmail.com";
  }
  const domain = normalized.slice(at);
  return `........${domain}`;
}

async function sendTwoFactorCodeEmail(user, code) {
  const cfg = window.NEPAS_2FA_EMAIL || {};
  const provider = String(cfg.provider || "").trim().toLowerCase();
  if (provider !== "emailjs") {
    return {
      ok: false,
      message: "2FA email service is not configured. Set window.NEPAS_2FA_EMAIL in config.js."
    };
  }

  const serviceId = String(cfg.serviceId || "").trim();
  const templateId = String(cfg.templateId || "").trim();
  const publicKey = String(cfg.publicKey || "").trim();
  if (!serviceId || !templateId || !publicKey) {
    return {
      ok: false,
      message: "2FA EmailJS config is incomplete. Add serviceId, templateId and publicKey."
    };
  }

  const payload = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      to_email: String(user.email || "").trim().toLowerCase(),
      email: String(user.email || "").trim().toLowerCase(),
      user_email: String(user.email || "").trim().toLowerCase(),
      recipient: String(user.email || "").trim().toLowerCase(),
      recipient_email: String(user.email || "").trim().toLowerCase(),
      to: String(user.email || "").trim().toLowerCase(),
      to_name: String(user.name || "Staff"),
      name: String(user.name || "Staff"),
      user_name: String(user.name || "Staff"),
      username: String(user.username || ""),
      verification_code: code,
      code,
      otp: code,
      passcode: code,
      message: `Your NEPAS verification code is ${code}.`,
      app_name: "NEPAS Management System"
    }
  };

  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return {
        ok: false,
        message: `Failed to send 2FA code (EmailJS ${res.status}). ${body ? `Details: ${body}` : ""}`.trim()
      };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, message: "Failed to reach email service. Check internet or EmailJS setup." };
  }
}

function handleCreateCase(event) {
  event.preventDefault();
  const user = getCurrentUser();

  if (!hasAccess("intake")) {
    return;
  }

  const formData = new FormData(intakeForm);
  const sequence = String(state.sequence).padStart(4, "0");
  const caseId = `NEP-${new Date().getFullYear()}-${sequence}`;
  const registrationDateTime = String(formData.get("registrationDateTime") || "").trim();
  const registeredAt = registrationDateTime ? new Date(registrationDateTime).toISOString() : nowISO();
  const dateOfBirth = String(formData.get("dateOfBirth") || "").trim();
  const selectedCounty = normalizeCounty(String(formData.get("county") || "").trim());
  const selectedFacility = String(formData.get("facility") || "").trim();
  const selectedLocation = String(formData.get("location") || "").trim();
  const intakeScreening = readScreeningFromForm(formData);
  const intakeScreeningScore = totalScreeningScore(intakeScreening);
  const screeningInsights = buildScreeningInsights(intakeScreening);
  const allowedCounties = getAllowedIntakeCounties(user);
  if (!allowedCounties.includes(selectedCounty)) {
    alert("You can only register clients within your assigned county/region.");
    return;
  }
  const allowedFacilities = getAllowedFacilitiesForCounty(selectedCounty, user);
  if (!allowedFacilities.includes(selectedFacility)) {
    alert("Select a valid facility within your assigned county/facility.");
    return;
  }
  const lockedFacility = getLockedFacilityForUser(user, selectedCounty);
  if (lockedFacility && selectedFacility !== lockedFacility) {
    alert("You can only register clients in your deployed facility.");
    return;
  }
  const allowedLocations = getLocationsForFacility(selectedFacility, selectedCounty);
  if (!allowedLocations.includes(selectedLocation)) {
    alert("Select a valid village/ward/location within the selected facility catchment area.");
    return;
  }
  const age = calculateAgeFromDob(dateOfBirth);
  if (!dateOfBirth || !Number.isFinite(age) || age < 0 || age > 120) {
    alert("Enter a valid date of birth.");
    return;
  }

  const intakeSeverity = deriveSeverityFromComposite(intakeScreeningScore, 0);
  const intakeRecommendation = `${recommendationForSeverity(intakeSeverity)} | ${screeningInsights.recommendation}`;
  const autoEscalate = intakeSeverity === "severe";

  const newCase = {
    caseId,
    clientName: String(formData.get("clientName") || "").trim(),
    age,
    dateOfBirth,
    county: selectedCounty,
    facility: selectedFacility,
    location: selectedLocation,
    cluster: deriveClusterForCounty(selectedCounty),
    source: String(formData.get("source") || "").trim(),
    caregiver: String(formData.get("caregiver") || "").trim(),
    notes: String(formData.get("notes") || "").trim(),
    stage: autoEscalate ? "escalation" : "onboarding",
    score: null,
    severity: intakeSeverity,
    recommendation: intakeRecommendation,
    intakeScreening,
    screeningInsights,
    probableCondition: screeningInsights.condition,
    intakeScreeningScore,
    assessmentScreening: null,
    assessmentScreeningScore: 0,
    escalationStatus: autoEscalate ? "External Referral" : "Not Required",
    referralFacility: autoEscalate ? resolveReferralFacility({ probableCondition: screeningInsights.condition }, selectedCounty, intakeSeverity, screeningInsights.condition) : "",
    escortStatus: autoEscalate ? "Pending Escort" : "Not Applicable",
    referralTimeline: autoEscalate ? [{ ts: nowISO(), status: "External Referral", by: "System" }] : [],
    arrivedAt: "",
    referralClosedAt: "",
    reviewer: autoEscalate ? assignReferralOfficer({ probableCondition: screeningInsights.condition }, screeningInsights.condition) : "",
    followups: [],
    support: [],
    registeredAt,
    createdAt: registeredAt,
    updatedAt: nowISO()
  };

  state.sequence += 1;
  state.cases.push(newCase);
  addActivity(caseId, `Case created with intake screening score ${intakeScreeningScore} (${intakeSeverity})`, user.name);
  if (autoEscalate) {
    addActivity(caseId, "Auto-escalated from intake screening", "System");
  }

  intakeForm.reset();
  clearRealtimeSuggestion("intake");
  saveState();
  renderApp();
}

function handleAssessCase(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const formData = new FormData(assessmentForm);
  const caseId = String(formData.get("caseId") || "");
  const score = Number(formData.get("score") || 0);
  const notes = String(formData.get("notes") || "").trim();
  const assessmentScreening = readScreeningFromForm(formData);
  const assessmentScreeningScore = totalScreeningScore(assessmentScreening);
  const assessmentInsights = buildScreeningInsights(assessmentScreening);

  const c = findCase(caseId);
  if (!c || score < 1 || score > 9) {
    return;
  }

  const severity = deriveSeverityFromComposite(assessmentScreeningScore, score);
  const recommendation = `${recommendationForSeverity(severity)} | ${assessmentInsights.recommendation}`;

  c.score = score;
  c.assessmentScreening = assessmentScreening;
  c.screeningInsights = assessmentInsights;
  c.probableCondition = assessmentInsights.condition;
  c.assessmentScreeningScore = assessmentScreeningScore;
  c.severity = severity;
  c.recommendation = recommendation;
  c.notes = `${c.notes}\nAssessment: ${notes}`.trim();
  c.stage = severity === "severe" ? "escalation" : "intervention";
  c.escalationStatus = severity === "severe" ? "External Referral" : "Not Required";
  if (severity === "severe") {
    c.reviewer = assignReferralOfficer(c, c.probableCondition);
    c.referralFacility = resolveReferralFacility(c, c.county, severity, c.probableCondition);
    c.escortStatus = "Pending Escort";
    c.arrivedAt = "";
    c.referralClosedAt = "";
    pushReferralTimeline(c, "External Referral", "System");
  } else {
    c.referralFacility = "";
    c.escortStatus = "Not Applicable";
    c.arrivedAt = "";
    c.referralClosedAt = "";
  }
  c.updatedAt = nowISO();

  addActivity(c.caseId, `Assessment recorded: clinical ${score}, screening ${assessmentScreeningScore} (${severity})`, user.name);
  if (severity === "severe") {
    addActivity(c.caseId, "Auto-escalated to direct external referral", "System");
  }

  assessmentForm.reset();
  clearRealtimeSuggestion("assessment");
  saveState();
  renderApp();
}

function handleFollowup(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const formData = new FormData(followupForm);
  const caseId = String(formData.get("caseId") || "");
  const outcome = String(formData.get("outcome") || "");
  const notes = String(formData.get("notes") || "").trim();

  const c = findCase(caseId);
  if (!c) {
    return;
  }

  c.followups.push({ outcome, notes, by: user.name, ts: nowISO() });
  c.stage = outcome === "Closed" ? "closed" : "followup";
  if (outcome === "Closed" && c.escalationStatus === "External Referral" && !c.referralClosedAt) {
    c.referralClosedAt = nowISO();
    pushReferralTimeline(c, "Referral Completed", user.name);
  }
  c.updatedAt = nowISO();

  addActivity(c.caseId, `Follow-up recorded: ${outcome}`, user.name);

  followupForm.reset();
  saveState();
  renderApp();
}

function handleSupport(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!canAccessSupport(user)) {
    return;
  }
  const formData = new FormData(supportForm);
  const caseId = String(formData.get("caseId") || "");
  const service = String(formData.get("service") || "");
  const serviceDate = String(formData.get("serviceDate") || "");
  const notes = String(formData.get("notes") || "").trim();

  const c = findCase(caseId);
  if (!c) {
    return;
  }

  c.support.push({ service, serviceDate, notes, by: user.name, ts: nowISO() });
  c.updatedAt = nowISO();

  addActivity(c.caseId, `Support service added: ${service}`, user.name);

  supportForm.reset();
  saveState();
  renderApp();
}

async function handleSubmitStaffReport(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const formData = new FormData(staffReportForm);
  const titleValue = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const details = String(formData.get("details") || "").trim();
  if (!titleValue || !category || !details) {
    return;
  }

  const report = {
    id: `RPT-${String(Date.now()).slice(-6)}`,
    title: `${titleValue} [${category}]`,
    details,
    countyOrigin: normalizeCounty(String(user.county || "National")),
    submittedBy: user.name,
    submittedByUsername: user.username,
    submittedAt: nowISO(),
    updatedAt: nowISO(),
    status: "Pending",
    approvedBy: "",
    approvedAt: ""
  };

  state.staffReports.push(report);
  addActivity("REPORT", `Staff report submitted: ${report.id}`, user.name);
  notifyUserByUsername(user.username, `Your report ${report.id} was uploaded successfully and is pending approval.`);
  staffReportForm.reset();
  saveState();
  if (isSyncEnabled()) {
    try {
      await pushToServer();
    } catch (_) {
      // Keep local write; poll sync will retry.
    }
  }
  alert("Your report was submitted successfully.");
  renderApp();
}

async function handleSubmitBiweeklyReport(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const formData = new FormData(biweeklyReportForm);
  const periodStart = String(formData.get("periodStart") || "").trim();
  const periodEnd = String(formData.get("periodEnd") || "").trim();
  const details = String(formData.get("details") || "").trim();
  if (!periodStart || !periodEnd || !details) {
    return;
  }

  const report = {
    id: `RPT-${String(Date.now()).slice(-6)}`,
    title: `Biweekly General Report [${periodStart} to ${periodEnd}]`,
    details,
    category: "Biweekly General",
    countyOrigin: normalizeCounty(String(user.county || "National")),
    submittedBy: user.name,
    submittedByUsername: user.username,
    submittedAt: nowISO(),
    updatedAt: nowISO(),
    status: "Pending",
    approvedBy: "",
    approvedAt: ""
  };

  state.staffReports.push(report);
  addActivity("REPORT", `Biweekly general report submitted: ${report.id}`, user.name);
  notifyUserByUsername(user.username, `Your biweekly general report ${report.id} was uploaded successfully and is pending approval.`);
  biweeklyReportForm.reset();
  saveState();
  if (isSyncEnabled()) {
    try {
      await pushToServer();
    } catch (_) {
      // Keep local write; poll sync will retry.
    }
  }
  renderApp();
}

function handleGenerateCaseReport(event) {
  event.preventDefault();
  const user = getCurrentUser();
  const formData = new FormData(generateCaseReportForm);
  const caseId = String(formData.get("caseId") || "").trim();
  const titleValue = String(formData.get("title") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const record = findCase(caseId);
  if (!record || !titleValue || !summary) {
    return;
  }

  const report = {
    id: `RPT-${String(Date.now()).slice(-6)}`,
    title: `${titleValue} [Generated Case Report]`,
    details: summary,
    countyOrigin: normalizeCounty(String(record.county || user.county || "National")),
    submittedBy: user.name,
    submittedByUsername: user.username,
    submittedAt: nowISO(),
    updatedAt: nowISO(),
    status: "Pending",
    approvedBy: "",
    approvedAt: "",
    caseId: record.caseId,
    generatedFromCase: true,
    caseSnapshot: buildCaseArchiveSnapshot(record)
  };

  state.staffReports.push(report);
  addActivity(record.caseId, `Generated case report submitted: ${report.id}`, user.name);
  notifyUserByUsername(user.username, `Your generated report ${report.id} was submitted to Maxwel and Prof Susannah.`);
  notifyUserByUsername("maxwel.papai", `${user.name} generated case report ${report.id} for ${record.caseId}.`);
  notifyUserByUsername("susannah.leppanen", `${user.name} generated case report ${report.id} for ${record.caseId}.`);
  generateCaseReportForm.reset();
  saveState();
  renderApp();
}

function handlePasswordReset(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!canManageUsers(user)) {
    return;
  }

  const formData = new FormData(passwordResetForm);
  const userId = String(formData.get("userId") || "");
  const newPassword = String(formData.get("newPassword") || "").trim();
  if (!userId || newPassword.length < 6) {
    return;
  }

  const target = state.users.find((u) => u.id === userId);
  if (!target) {
    return;
  }

  target.password = newPassword;
  target.mustChangePassword = true;
  addActivity("USER", `Password reset for ${target.username}`, user.name);
  passwordResetForm.reset();
  saveState();
  renderApp();
}

function handleFirstPasswordChange(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    return;
  }

  const formData = new FormData(firstPasswordForm);
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "").trim();
  const confirmPassword = String(formData.get("confirmPassword") || "").trim();

  if (currentPassword !== user.password) {
    alert("Current password is incorrect.");
    return;
  }
  if (newPassword.length < 6) {
    alert("New password must be at least 6 characters.");
    return;
  }
  if (newPassword !== confirmPassword) {
    alert("New password and confirmation do not match.");
    return;
  }
  if (newPassword === currentPassword) {
    alert("New password must be different from current password.");
    return;
  }

  user.password = newPassword;
  user.mustChangePassword = false;
  addActivity("USER", `First-login password changed for ${user.username}`, user.name);
  firstPasswordForm.reset();
  saveState();
  renderApp();
}

async function handleAssignmentUpload(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!hasAccess("reports")) {
    return;
  }

  const formData = new FormData(assignmentForm);
  const titleValue = String(formData.get("title") || "").trim();
  const caseId = String(formData.get("caseId") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const pdfFile = formData.get("pdfFile");
  if (!titleValue || !(pdfFile instanceof File) || pdfFile.size === 0 || pdfFile.type !== "application/pdf") {
    return;
  }

  const fileData = await readFileAsDataUrl(pdfFile);
  const record = {
    id: `ASN-${String(Date.now()).slice(-6)}`,
    title: titleValue,
    caseId,
    notes,
    fileName: pdfFile.name,
    fileData,
    submittedBy: user.name,
    submittedByUsername: user.username,
    submittedAt: nowISO(),
    updatedAt: nowISO(),
    status: "Pending",
    approvedBy: "",
    approvedAt: ""
  };

  state.assignmentSubmissions.push(record);
  addActivity("ASSIGNMENT", `Assignment uploaded: ${record.id}`, user.name);
  notifyUserByUsername(user.username, `Your assignment ${record.id} was uploaded successfully and is pending approval.`);
  assignmentForm.reset();
  saveState();
  alert("Your upload was submitted successfully.");
  renderApp();
}

function handleTrainingSession(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!isTrainer(user)) {
    return;
  }

  const formData = new FormData(trainingForm);
  const session = {
    id: `TR-${String(Date.now()).slice(-6)}`,
    title: String(formData.get("title") || "").trim(),
    status: String(formData.get("status") || "").trim(),
    date: String(formData.get("date") || ""),
    location: String(formData.get("location") || "").trim(),
    audience: String(formData.get("audience") || "").trim(),
    trainer: "Prof Susannah Leppanen",
    notes: String(formData.get("notes") || "").trim(),
    updatedAt: nowISO()
  };

  if (!session.title || !session.status || !session.date) {
    return;
  }

  state.trainings.push(session);
  addActivity("TRAINING", `Training session added: ${session.title}`, user.name);
  trainingForm.reset();
  saveState();
  renderApp();
}

async function handleTrainingMaterial(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!canPublishTrainingUpdates(user)) {
    return;
  }

  const formData = new FormData(materialForm);
  const titleValue = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const pdfFile = formData.get("pdfFile");

  if (!titleValue || !(pdfFile instanceof File) || pdfFile.size === 0 || pdfFile.type !== "application/pdf") {
    return;
  }

  const fileData = await readFileAsDataUrl(pdfFile);
  const uploadedAt = nowISO();
  const expiresAt = addDaysISO(uploadedAt, 5);

  state.trainingMaterials.push({
    id: `MAT-${String(Date.now()).slice(-6)}`,
    title: titleValue,
    fileName: pdfFile.name,
    fileData,
    description,
    by: user.name,
    ts: uploadedAt,
    expiresAt
  });

  addActivity("TRAINING", `Learning material published: ${titleValue}`, user.name);
  notifyUserByUsername(user.username, `Your learning material ${titleValue} was uploaded successfully.`);
  materialForm.reset();
  saveState();
  alert("Your upload was submitted successfully.");
  renderApp();
}

async function handleTrainingSubmission(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!hasAccess("training")) {
    return;
  }

  const formData = new FormData(trainingSubmissionForm);
  const titleValue = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const docFile = formData.get("docFile");
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ];
  const allowedNames = [".pdf", ".doc", ".docx"];
  const fileName = docFile instanceof File ? String(docFile.name || "") : "";
  const extensionOk = allowedNames.some((ext) => fileName.toLowerCase().endsWith(ext));
  if (!titleValue || !category || !(docFile instanceof File) || docFile.size === 0 || (!allowedTypes.includes(docFile.type) && !extensionOk)) {
    return;
  }

  const fileData = await readFileAsDataUrl(docFile);
  const record = {
    id: `TRN-${String(Date.now()).slice(-6)}`,
    title: titleValue,
    category,
    notes,
    fileName,
    fileData,
    submittedBy: user.name,
    submittedByUsername: user.username,
    submittedAt: nowISO(),
    updatedAt: nowISO(),
    status: "Pending",
    approvedBy: "",
    approvedAt: "",
    deletedAt: ""
  };

  state.trainingSubmissions.push(record);
  addActivity("TRAINING", `Training upload submitted: ${record.id}`, user.name);
  notifyUserByUsername(user.username, `Your training upload ${record.id} was uploaded successfully and is pending approval.`);
  trainingSubmissionForm.reset();
  saveState();
  alert("Your upload was submitted successfully.");
  renderApp();
}

function handleTrainingUpdate(event) {
  event.preventDefault();
  const user = getCurrentUser();
  if (!canPublishTrainingUpdates(user)) {
    return;
  }

  const formData = new FormData(trainingUpdateForm);
  const message = String(formData.get("message") || "").trim();
  if (!message) {
    return;
  }

  state.trainingUpdates.push({
    id: `UPD-${String(Date.now()).slice(-6)}`,
    message,
    by: user.name,
    ts: nowISO()
  });

  addActivity("TRAINING", "Training update posted", user.name);
  trainingUpdateForm.reset();
  saveState();
  renderApp();
}

function findCase(caseId) {
  return state.cases.find((c) => c.caseId === caseId);
}

function getVisibleCases(user) {
  if (user.role === "Core Team" || user.role === "Super Admin") {
    return state.cases;
  }

  if (user.role === "ICT Officer" || user.role === "HR Supervisor") {
    if (isFacilityScopedUser(user)) {
      return state.cases.filter((c) => doesCaseMatchFacilityScope(c, user));
    }
    return state.cases;
  }

  if (user.role === "Referral Officer") {
    return state.cases.filter(
      (c) => c.reviewer === user.name || c.escalationStatus === "External Referral" || c.stage === "escalation"
    );
  }

  if (user.role === "Cluster Supervisor") {
    const assigned = Array.isArray(user.assignedCounties) ? user.assignedCounties : [];
    const countyScoped = assigned.length > 0
      ? state.cases.filter((c) => assigned.includes(c.county))
      : state.cases.filter((c) => c.cluster === user.cluster);

    if (user.canViewAllReferrals) {
      const referrals = state.cases.filter((c) => c.escalationStatus === "External Referral");
      const byId = new Map();
      [...countyScoped, ...referrals].forEach((c) => byId.set(c.caseId, c));
      return Array.from(byId.values());
    }

    return countyScoped;
  }

  const baselineCases = state.cases.filter((c) => c.county === user.county || c.cluster === user.cluster);
  if (isFacilityScopedUser(user)) {
    return baselineCases.filter((c) => doesCaseMatchFacilityScope(c, user));
  }
  return baselineCases;
}

function isFacilityScopedUser(user) {
  if (!user) {
    return false;
  }
  const facility = String(user.facility || "").trim();
  if (!facility) {
    return false;
  }
  return !["Core Team", "Super Admin", "Referral Officer", "Cluster Supervisor"].includes(String(user.role || ""));
}

function doesCaseMatchFacilityScope(caseRecord, user) {
  if (!caseRecord || !user) {
    return false;
  }
  const userFacility = String(user.facility || "").trim().toLowerCase();
  const userCounty = normalizeCounty(String(user.county || "").trim());
  const caseFacility = String(caseRecord.facility || "").trim().toLowerCase();
  const caseCounty = normalizeCounty(String(caseRecord.county || "").trim());
  if (!userFacility) {
    return caseCounty === userCounty || caseRecord.cluster === user.cluster;
  }
  return caseFacility === userFacility && (!userCounty || caseCounty === userCounty);
}

function addActivity(caseId, action, actor) {
  const current = getCurrentUser();
  state.activity.push({
    ts: nowISO(),
    caseId,
    action,
    user: actor || (current ? current.name : "System"),
    location: current ? deriveActivityLocation(current) : "System"
  });
}

function deriveActivityLocation(user) {
  if (!user) {
    return "System";
  }
  const facility = String(user.facility || "").trim();
  const county = normalizeCounty(String(user.county || "").trim());
  const cluster = String(user.cluster || "").trim();
  if (facility) {
    return `${facility}${county ? `, ${county}` : ""}`;
  }
  if (county && cluster) {
    return `${county} | ${cluster}`;
  }
  if (county) {
    return county;
  }
  return cluster || "Unknown";
}

function getReportOriginCounty(report) {
  const explicit = normalizeCounty(String(report?.countyOrigin || "").trim());
  if (explicit) {
    return explicit;
  }
  const username = String(report?.submittedByUsername || "").trim().toLowerCase();
  const owner = (state.users || []).find((u) => String(u.username || "").trim().toLowerCase() === username);
  return normalizeCounty(String(owner?.county || "National"));
}

function getReportArchiveSortTime(report) {
  return String(report?.updatedAt || report?.archivedAt || report?.submittedAt || "");
}

function buildCaseArchiveSnapshot(record) {
  if (!record) {
    return null;
  }
  return {
    caseId: record.caseId,
    clientName: record.clientName,
    dateOfBirth: record.dateOfBirth,
    age: record.age,
    county: record.county,
    facility: record.facility,
    location: record.location,
    source: record.source,
    caregiver: record.caregiver,
    stage: record.stage,
    severity: record.severity,
    recommendation: record.recommendation,
    reviewer: record.reviewer,
    referralFacility: record.referralFacility,
    escortStatus: record.escortStatus,
    updatedAt: record.updatedAt
  };
}

function canAccessReferralTracking(user) {
  if (!user) {
    return false;
  }

  const username = String(user.username || "").trim().toLowerCase();
  if (user.role === "Core Team") {
    return true;
  }

  return ["caleb.barasa", "musa.lepose", "dominic.koech"].includes(username);
}

function canAccessSupport(user) {
  if (!user) {
    return false;
  }
  if (user.role === "Core Team" || user.role === "Super Admin") {
    return true;
  }
  return user.username === "scovia.ngecho";
}

function canViewClientNames(user) {
  if (!user) {
    return false;
  }
  if (user.role === "Core Team") {
    return true;
  }
  return String(user.username || "").trim().toLowerCase() === "caleb.barasa";
}

function formatClientDisplay(caseRecord, canViewNames) {
  const caseId = String(caseRecord?.caseId || "-");
  const name = String(caseRecord?.clientName || "").trim();
  if (canViewNames && name) {
    return `${caseId} (${name})`;
  }
  return caseId;
}

function canManageUsers(user) {
  if (!user) {
    return false;
  }
  return canSuperAdmin(user);
}

function canSuperAdmin(user) {
  if (!user) {
    return false;
  }
  return ["maxwel.papai", "steve.wafula"].includes(String(user.username || "").trim().toLowerCase());
}

function isAllowedReferralOfficerUsername(username) {
  return REFERRAL_OFFICER_USERNAMES.includes(String(username || "").trim().toLowerCase());
}

function isRequiredSystemUser(username) {
  return [
    "officer.nairobi",
    "supervisor.cluster1",
    "maxwel.papai",
    "susannah.leppanen",
    "pascalia.papai",
    "simon.kamar",
    "justus.musyoka",
    "caleb.barasa",
    "musa.lepose",
    "scovia.ngecho",
    "silas.osheyo",
    "elizabeth.amoit",
    "steve.wafula",
    "rosemary.omunyu",
    "lilian.iseren",
    "wilson.nalwa",
    "hudson.obembi",
    "winnie.adeke",
    "vincent.maniagi",
    "steve.njoroge",
    "mariam.maulid",
    "dominic.koech",
    "yvonne.shira",
    "chalean.isabella",
    "levi.ipala",
    "eliud.ojala"
  ].includes(String(username || "").trim().toLowerCase());
}

function canApproveStaffReports(user) {
  if (!user) {
    return false;
  }
  if (["u3", "u4"].includes(String(user.id || ""))) {
    return true;
  }
  return ["maxwel.papai", "susannah.leppanen"].includes(String(user.username || "").trim().toLowerCase());
}

function canAccessReportArchive(user) {
  if (!user) {
    return false;
  }
  if (canApproveStaffReports(user)) {
    return true;
  }
  return !!getActiveArchiveGrant(user);
}

function getArchiveAccessStatus(user) {
  if (!user) {
    return "None";
  }
  const activeGrant = getActiveArchiveGrant(user);
  if (activeGrant) {
    return "Approved";
  }
  const username = String(user.username || "").trim().toLowerCase();
  const latest = (state.archiveAccessRequests || [])
    .filter((item) => String(item.requestedByUsername || "").trim().toLowerCase() === username)
    .slice()
    .sort((a, b) => String(b.updatedAt || b.requestedAt || "").localeCompare(String(a.updatedAt || a.requestedAt || "")))[0];
  if (latest && String(latest.status || "") === "Approved") {
    return "Expired";
  }
  return latest ? String(latest.status || "Pending") : "None";
}

function getActiveArchiveGrant(user) {
  if (!user || canApproveStaffReports(user)) {
    return null;
  }
  const username = String(user.username || "").trim().toLowerCase();
  return (state.archiveAccessRequests || [])
    .filter((item) => String(item.requestedByUsername || "").trim().toLowerCase() === username)
    .filter((item) => String(item.status || "") === "Approved")
    .filter((item) => {
      const expiry = new Date(String(item.expiresAt || "")).getTime();
      return Number.isFinite(expiry) && expiry > Date.now();
    })
    .slice()
    .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))[0] || null;
}

function getAllowedIntakeCounties(user) {
  if (!user) {
    return [];
  }

  if (isFacilityScopedUser(user)) {
    return [normalizeCounty(user.county)];
  }

  if (user.role === "Cluster Supervisor") {
    if (Array.isArray(user.assignedCounties) && user.assignedCounties.length > 0) {
      return user.assignedCounties.map((county) => normalizeCounty(county));
    }
    return [normalizeCounty(user.county)];
  }

  return OPERATING_COUNTIES.slice();
}

function renderIntakeCountyOptions(user) {
  const select = intakeForm ? intakeForm.querySelector("select[name='county']") : null;
  if (!select) {
    return;
  }

  const counties = getAllowedIntakeCounties(user);
  const current = normalizeCounty(select.value || "");
  const defaultCounty = isFacilityScopedUser(user) && counties.length === 1 ? counties[0] : "";
  const validCurrent = counties.includes(current) ? current : defaultCounty;

  select.innerHTML = `<option value="">Select county</option>${counties
    .map((county) => `<option value="${county}">${county}</option>`)
    .join("")}`;
  select.value = validCurrent;
}

function renderIntakeFacilityOptions(user) {
  const countySelect = intakeForm ? intakeForm.querySelector("select[name='county']") : null;
  const facilitySelect = intakeForm ? intakeForm.querySelector("select[name='facility']") : null;
  if (!countySelect || !facilitySelect) {
    return;
  }

  const selectedCounty = normalizeCounty(String(countySelect.value || ""));
  const allowedCounties = getAllowedIntakeCounties(user);
  const effectiveCounty = allowedCounties.includes(selectedCounty) ? selectedCounty : "";
  const facilities = getAllowedFacilitiesForCounty(effectiveCounty, user);
  const lockedFacility = getLockedFacilityForUser(user, effectiveCounty);
  const current = String(facilitySelect.value || "");
  const validCurrent = facilities.includes(current) ? current : "";

  facilitySelect.innerHTML = `<option value="">Select facility</option>${facilities
    .map((facility) => `<option value="${facility}">${facility}</option>`)
    .join("")}`;
  facilitySelect.value = lockedFacility && facilities.includes(lockedFacility) ? lockedFacility : validCurrent;
}

function renderIntakeLocationOptions(user) {
  const countySelect = intakeForm ? intakeForm.querySelector("select[name='county']") : null;
  const facilitySelect = intakeForm ? intakeForm.querySelector("select[name='facility']") : null;
  const locationSelect = intakeForm ? intakeForm.querySelector("select[name='location']") : null;
  if (!countySelect || !facilitySelect || !locationSelect) {
    return;
  }

  const selectedCounty = normalizeCounty(String(countySelect.value || ""));
  const selectedFacility = String(facilitySelect.value || "").trim();
  const allowedCounties = getAllowedIntakeCounties(user);
  const effectiveCounty = allowedCounties.includes(selectedCounty) ? selectedCounty : "";
  const locations = getLocationsForFacility(selectedFacility, effectiveCounty);
  const current = String(locationSelect.value || "");
  const validCurrent = locations.includes(current) ? current : "";

  locationSelect.innerHTML = `<option value="">Select location</option>${locations
    .map((location) => `<option value="${location}">${location}</option>`)
    .join("")}`;
  locationSelect.value = validCurrent;
}

function getAllowedFacilitiesForCounty(county, user) {
  if (!county) {
    return [];
  }
  const facilities = getFacilitiesForCounty(county);
  const lockedFacility = getLockedFacilityForUser(user, county);
  if (lockedFacility) {
    return facilities.includes(lockedFacility) ? [lockedFacility] : [lockedFacility];
  }
  return facilities;
}

function getLockedFacilityForUser(user, county) {
  if (!isFacilityScopedUser(user)) {
    return "";
  }
  const assignedCounty = normalizeCounty(String(user.county || ""));
  const assignedFacility = String(user.facility || "").trim();
  if (!assignedFacility || (county && assignedCounty !== normalizeCounty(county))) {
    return "";
  }
  return assignedFacility;
}

function getFacilitiesForCounty(county) {
  const normalizedCounty = normalizeCounty(county);
  const explicitFacilities = FACILITY_DIRECTORY
    .filter((item) => item.county === normalizedCounty)
    .map((item) => item.facility);
  if (explicitFacilities.length > 0) {
    return explicitFacilities;
  }
  if (normalizedCounty === "Nairobi County") {
    return ["Neurowell Center of Excellence, Nairobi"];
  }
  return normalizedCounty ? [`${normalizedCounty.replace(" County", "")} Neurowell Clinic`] : [];
}

function getLocationsForFacility(facility, countyHint) {
  const selectedFacility = String(facility || "").trim();
  if (selectedFacility) {
    const mappedFacility = FACILITY_DIRECTORY.find((item) => item.facility === selectedFacility);
    if (mappedFacility) {
      return mappedFacility.wards.slice();
    }
    if (selectedFacility === "Neurowell Center of Excellence, Nairobi") {
      return (COUNTY_WARD_FALLBACK["Nairobi County"] || []).slice();
    }
  }
  const county = normalizeCounty(countyHint || getFacilityCounty(selectedFacility));
  return county ? (COUNTY_WARD_FALLBACK[county] || []).slice() : [];
}

function getFacilityCounty(facility) {
  const selectedFacility = String(facility || "").trim();
  const match = FACILITY_DIRECTORY.find((item) => item.facility === selectedFacility);
  if (match) {
    return match.county;
  }
  if (selectedFacility === "Neurowell Center of Excellence, Nairobi") {
    return "Nairobi County";
  }
  if (selectedFacility.endsWith(" Neurowell Clinic")) {
    return normalizeCounty(selectedFacility.replace(" Neurowell Clinic", ""));
  }
  return "";
}

function deriveClusterForCounty(county) {
  const normalized = normalizeCounty(county);
  if (["Busia County", "Bungoma County", "Transnzoia County", "Kakamega County"].includes(normalized)) {
    return "Cluster 1";
  }
  if (["Nandi County", "Kisii County", "Migori County", "Kericho County", "Bomet County", "Nakuru County"].includes(normalized)) {
    return "Cluster 2";
  }
  if (["Muranga County", "Kiambu County", "Nairobi County", "Kajiado County", "Machakos County", "Kitui County", "Makueni County", "Taita Taveta County"].includes(normalized)) {
    return "Cluster 3";
  }
  if (["Kwale County", "Kilifi County"].includes(normalized)) {
    return "Cluster 4";
  }
  return "Cluster 1";
}

function pushReferralTimeline(caseRecord, status, by) {
  if (!caseRecord.referralTimeline) {
    caseRecord.referralTimeline = [];
  }

  const last = caseRecord.referralTimeline[caseRecord.referralTimeline.length - 1];
  if (last && last.status === status) {
    return;
  }

  caseRecord.referralTimeline.push({
    ts: nowISO(),
    status,
    by: by || "System"
  });
}

function assignReferralOfficer(caseRef, conditionHint) {
  const settings = normalizeSettings(state.settings);
  const caseRecord = typeof caseRef === "object" && caseRef ? caseRef : null;
  const condition = String(conditionHint || caseRecord?.probableCondition || "").trim().toLowerCase();
  if (isNeurodevelopmentCondition(condition)) {
    return settings.referral.neurodevelopmentSpecialist || "Prof Susannah Leppanen";
  }
  const referralOfficers = (state.users || []).filter((u) => isAllowedReferralOfficerUsername(u.username));
  if (referralOfficers.length === 0) {
    return settings.referral.medicalSpecialist || "Dr Caleb Barasa";
  }
  const key = String(caseRecord?.caseId || condition || "referral");
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash + key.charCodeAt(i)) % referralOfficers.length;
  }
  return referralOfficers[hash].name;
}

function isNeurodevelopmentCondition(conditionHint) {
  const condition = String(conditionHint || "").trim().toLowerCase();
  return ["autism", "adhd", "speech"].includes(condition);
}

function resolveReferralFacility(caseRef, countyHint, severityHint, conditionHint) {
  const settings = normalizeSettings(state.settings);
  const caseRecord = typeof caseRef === "object" && caseRef ? caseRef : null;
  const county = normalizeCounty(String(countyHint || caseRecord?.county || ""));
  const condition = String(conditionHint || caseRecord?.probableCondition || "").trim().toLowerCase();
  if (isNeurodevelopmentCondition(condition)) {
    return settings.referral.nationalReferralCenter || "Neurowell Center of Excellence, Nairobi";
  }
  return defaultFacilityForCounty(county);
}

function nextEscortStatus(current) {
  const sequence = ["Pending Escort", "Escorted", "Arrived at Facility", "Referral Completed"];
  const idx = sequence.indexOf(current || "Pending Escort");
  return sequence[idx >= 0 && idx < sequence.length - 1 ? idx + 1 : sequence[0]];
}

function defaultFacilityForCounty(county) {
  const normalized = normalizeCounty(county);
  const settings = normalizeSettings(state.settings);
  if (!normalized || normalized === "Nairobi County") {
    return settings.referral.nationalReferralCenter || "Neurowell Center of Excellence, Nairobi";
  }
  return `${normalized.replace(" County", "")} County Referral Hospital`;
}

function removeExpiredMaterials(materials) {
  const now = Date.now();
  return materials.filter((m) => {
    if (!m.expiresAt) {
      return false;
    }
    return new Date(m.expiresAt).getTime() > now;
  });
}

function removeExpiredApprovedReports(reports) {
  const now = Date.now();
  return (reports || []).filter((r) => {
    if (!r || typeof r !== "object") {
      return false;
    }
    if (r.deletedAt) {
      const deletedTime = new Date(r.deletedAt).getTime();
      if (!Number.isFinite(deletedTime)) {
        return false;
      }
      // Keep tombstones for sync conflict resolution for 30 days.
      return now - deletedTime <= 30 * 24 * 60 * 60 * 1000;
    }
    if (r.archivedAt) {
      return true;
    }
    if (r.status !== "Approved") {
      return true;
    }
    if (!r.expiresAt) {
      return true;
    }
    const expiry = new Date(r.expiresAt).getTime();
    return Number.isFinite(expiry) && expiry > now;
  });
}

function makeNotification(message, toUsername, meta) {
  const id = `NTF-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    toUsername: String(toUsername || "").trim().toLowerCase(),
    message: String(message || "").trim(),
    ts: nowISO(),
    updatedAt: nowISO(),
    readAt: "",
    ...(meta || {})
  };
}

function notifyUserByUsername(username, message, meta) {
  const toUsername = String(username || "").trim().toLowerCase();
  if (!toUsername || !message) {
    return;
  }
  if (!Array.isArray(state.notifications)) {
    state.notifications = [];
  }
  state.notifications.push(makeNotification(message, toUsername, meta));
}

function getUserNotifications(user) {
  if (!user) {
    return [];
  }
  const username = String(user.username || "").trim().toLowerCase();
  return (state.notifications || [])
    .filter((n) => String(n.toUsername || "").trim().toLowerCase() === username)
    .slice()
    .sort((a, b) => String(b.ts || "").localeCompare(String(a.ts || "")));
}

function renderNotifications(user) {
  if (!notificationsBtn || !notificationsPanel || !notificationsList || !notificationCount) {
    return;
  }
  const items = getUserNotifications(user);
  const unread = items.filter((n) => !n.readAt).length;
  notificationCount.textContent = String(unread);
  notificationsList.innerHTML = items
    .slice(0, 30)
    .map((n) => `<div class="notification-item ${n.readAt ? "" : "unread"}">
      <p>${n.message}</p>
      <small>${formatDateTime(n.ts)}</small>
    </div>`)
    .join("") || `<p class="empty">No notifications.</p>`;
}

function toggleNotificationsPanel() {
  if (!notificationsPanel) {
    return;
  }
  notificationsPanel.hidden = !notificationsPanel.hidden;
}

function handleMarkNotificationsRead() {
  const user = getCurrentUser();
  if (!user) {
    return;
  }
  const username = String(user.username || "").trim().toLowerCase();
  let changed = false;
  (state.notifications || []).forEach((n) => {
    if (String(n.toUsername || "").trim().toLowerCase() === username && !n.readAt) {
      n.readAt = nowISO();
      n.updatedAt = n.readAt;
      changed = true;
    }
  });
  if (changed) {
    saveState();
  }
  renderNotifications(user);
}

function addDaysISO(isoString, days) {
  const dt = new Date(isoString);
  dt.setDate(dt.getDate() + days);
  return dt.toISOString();
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

async function startCrossDeviceSync() {
  if (!isSyncEnabled()) {
    return;
  }
  await syncFromServer();
  renderAppIfIdle();
  window.addEventListener("focus", async () => {
    await syncFromServer();
    renderAppIfIdle();
  });
  setInterval(async () => {
    await syncFromServer();
    renderAppIfIdle();
  }, SYNC_INTERVAL_MS);
}

function renderAppIfIdle() {
  if (shouldDeferInteractiveRender()) {
    return;
  }
  renderApp();
}

function shouldDeferInteractiveRender() {
  if (activeView !== "settings" || !settingsContent) {
    return false;
  }
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) {
    return false;
  }
  if (!settingsContent.contains(active)) {
    return false;
  }
  return ["INPUT", "SELECT", "TEXTAREA"].includes(active.tagName);
}

function scheduleServerSync() {
  if (!isSyncEnabled()) {
    return;
  }
  if (pendingSyncTimer) {
    clearTimeout(pendingSyncTimer);
  }
  pendingSyncTimer = setTimeout(() => {
    pushToServer().catch((error) => {
      console.warn("NEPAS sync push failed:", error?.message || error);
    });
  }, 400);
}

async function pushToServer() {
  const writeAt = Math.max(Date.now(), lastLocalWriteAt);
  const cfg = getResolvedSyncConfig();
  if (!cfg.enabled) {
    return;
  }

  let mergedShared = getSharedState();
  try {
    const latest = await fetch(withNoCache(cfg.readUrl), { method: "GET", cache: "no-store" });
    if (latest.ok) {
      const remotePayload = await latest.json();
      if (remotePayload && remotePayload.shared) {
        mergedShared = mergeSharedState(remotePayload.shared, mergedShared);
      }
    }
  } catch (_) {
    // Continue with local shared state if remote read fails.
  }

  const payload = {
    shared: mergedShared,
    updatedAt: new Date(writeAt).toISOString()
  };

  if (cfg.provider === "firebase") {
    const res = await fetch(cfg.firebaseWriteUrl, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`Firebase sync failed: ${res.status}`);
    }
    hasPendingLocalChanges = false;
    lastAppliedServerAt = writeAt;
    return;
  }

  if (cfg.provider === "http") {
    const res = await fetch(cfg.httpWriteUrl, {
      method: cfg.httpWriteMethod,
      headers: { "Content-Type": "application/json", ...(cfg.httpHeaders || {}) },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`HTTP sync failed: ${res.status}`);
    }
    hasPendingLocalChanges = false;
    lastAppliedServerAt = writeAt;
    return;
  }

  const res = await fetch(cfg.localApiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error(`Local sync failed: ${res.status}`);
  }
  hasPendingLocalChanges = false;
  lastAppliedServerAt = writeAt;
}

async function syncFromServer() {
  if (isSyncingFromServer) {
    return;
  }

  isSyncingFromServer = true;
  try {
    const cfg = getResolvedSyncConfig();
    if (!cfg.enabled) {
      return;
    }

    const response = await fetch(withNoCache(cfg.readUrl), {
      method: "GET",
      cache: "no-store"
    });
    if (!response.ok) {
      return;
    }
    const payload = await response.json();
    if (!payload || !payload.shared) {
      return;
    }
    const serverAt = payload.updatedAt ? new Date(payload.updatedAt).getTime() : 0;
    if (!Number.isFinite(serverAt) || serverAt <= 0) {
      return;
    }

    if (serverAt <= lastAppliedServerAt) {
      return;
    }

    if (hasPendingLocalChanges && serverAt < lastLocalWriteAt) {
      return;
    }

    applySharedState(payload.shared);
    lastAppliedServerAt = serverAt;
    if (serverAt >= lastLocalWriteAt) {
      hasPendingLocalChanges = false;
    }
    persistStateToLocal(state);
  } catch (_) {
    // Keep local-first behavior if sync endpoint is unreachable.
  } finally {
    isSyncingFromServer = false;
  }
}

function getSharedState() {
  const shared = {};
  SHARED_KEYS.forEach((key) => {
    shared[key] = state[key];
  });
  return shared;
}

function applySharedState(shared) {
  const stickySessionUserId = String(localStorage.getItem(SESSION_USER_KEY) || "").trim();
  SHARED_KEYS.forEach((key) => {
    if (shared[key] !== undefined) {
      state[key] = shared[key];
    }
  });
  if (!state.sessionUserId && stickySessionUserId) {
    state.sessionUserId = stickySessionUserId;
  }
  state.settings = normalizeSettings(state.settings);
  state.users = normalizeUsers(mergeRequiredUsers(state.users || []), state.settings);
  state.cases = normalizeCases(state.cases || []);
  state.staffReports = removeExpiredApprovedReports(Array.isArray(state.staffReports) ? state.staffReports : []);
  state.assignmentSubmissions = Array.isArray(state.assignmentSubmissions) ? state.assignmentSubmissions : [];
  state.trainingMaterials = removeExpiredMaterials(Array.isArray(state.trainingMaterials) ? state.trainingMaterials : []);
  state.trainingSubmissions = Array.isArray(state.trainingSubmissions) ? state.trainingSubmissions : [];
  state.notifications = normalizeNotifications(Array.isArray(state.notifications) ? state.notifications : []);
}

function normalizeUsers(users, settingsSource) {
  const rolePermissions = getRolePermissionsMap(settingsSource);
  return (users || [])
    .filter((u) => u && typeof u === "object")
    .map((u) => {
      const fallbackRole = "Assessment Officer";
      let role = rolePermissions[u.role] ? u.role : fallbackRole;
      if (role === "Referral Officer" && !isAllowedReferralOfficerUsername(u.username)) {
        role = fallbackRole;
      }
      return {
        id: String(u.id || ""),
        username: String(u.username || "").trim(),
        email: String(u.email || "").trim().toLowerCase(),
        password: String(u.password || "nepas123"),
        name: String(u.name || "Staff User"),
        role,
        county: normalizeCounty(String(u.county || "Nairobi County")),
        facility: String(u.facility || ""),
        cluster: String(u.cluster || "Cluster 1"),
        assignedCounties: Array.isArray(u.assignedCounties) ? u.assignedCounties.map((c) => normalizeCounty(String(c))) : undefined,
        canViewAllReferrals: !!u.canViewAllReferrals,
        escortOfficer: !!u.escortOfficer,
        active: u.active !== false,
        twoFactorLocked: !!u.twoFactorLocked,
        mustChangePassword: u.mustChangePassword !== false
      };
    })
    .filter((u) => u.username.length > 0);
}

function getRolePermissionsMap() {
  const settings = normalizeSettings(arguments.length > 0 ? arguments[0] : state?.settings);
  const custom = {};
  (settings.customRoles || []).forEach((role) => {
    custom[role.name] = Array.isArray(role.permissions) ? role.permissions : [];
  });
  return { ...ROLE_PERMISSIONS, ...custom };
}

function isCustomRole(roleName) {
  const settings = normalizeSettings(state.settings);
  return (settings.customRoles || []).some((role) => role.name === roleName);
}

function normalizeCases(cases) {
  return (cases || [])
    .filter((c) => c && typeof c === "object")
    .map((c) => {
      const timeline = Array.isArray(c.referralTimeline) ? c.referralTimeline : [];
      if (timeline.length === 0 && c.escalationStatus === "External Referral") {
        timeline.push({ ts: c.updatedAt || nowISO(), status: "External Referral", by: c.reviewer || "System" });
      }

      return {
        ...c,
        caseId: String(c.caseId || ""),
        county: normalizeCounty(c.county || ""),
        facility: String(c.facility || ""),
        location: String(c.location || ""),
        clientName: String(c.clientName || ""),
        age: Number.isFinite(Number(c.age)) ? Number(c.age) : 0,
        dateOfBirth: String(c.dateOfBirth || ""),
        stage: String(c.stage || "onboarding"),
        severity: String(c.severity || "none"),
        score: Number.isFinite(Number(c.score)) ? Number(c.score) : null,
        intakeScreening: c.intakeScreening && typeof c.intakeScreening === "object"
          ? c.intakeScreening
          : { communication: 0, behavior: 0, function: 0, caregiver: 0 },
        intakeScreeningScore: Number.isFinite(Number(c.intakeScreeningScore))
          ? Number(c.intakeScreeningScore)
          : totalScreeningScore(c.intakeScreening || {}),
        assessmentScreening: c.assessmentScreening && typeof c.assessmentScreening === "object"
          ? c.assessmentScreening
          : { communication: 0, behavior: 0, function: 0, caregiver: 0 },
        assessmentScreeningScore: Number.isFinite(Number(c.assessmentScreeningScore))
          ? Number(c.assessmentScreeningScore)
          : totalScreeningScore(c.assessmentScreening || {}),
        screeningInsights: c.screeningInsights && typeof c.screeningInsights === "object"
          ? c.screeningInsights
          : buildScreeningInsights(c.assessmentScreening || c.intakeScreening || {}),
        probableCondition: String(c.probableCondition || inferCondition(c)),
        escalationStatus: String(c.escalationStatus || "Not Required"),
        referralFacility: c.referralFacility || "",
        escortStatus: c.escortStatus || (c.escalationStatus === "External Referral" ? "Pending Escort" : "Not Applicable"),
        referralTimeline: timeline,
        followups: Array.isArray(c.followups) ? c.followups : [],
        support: Array.isArray(c.support) ? c.support : [],
        arrivedAt: c.arrivedAt || "",
        referralClosedAt: c.referralClosedAt || "",
        cluster: String(c.cluster || deriveClusterForCounty(c.county || "")),
        registeredAt: c.registeredAt || c.createdAt || nowISO(),
        createdAt: c.createdAt || c.registeredAt || nowISO(),
        updatedAt: c.updatedAt || nowISO()
      };
    })
    .filter((c) => c.caseId.length > 0);
}

function isSyncEnabled() {
  return getResolvedSyncConfig().enabled;
}

function getResolvedSyncConfig() {
  const userConfig = window.NEPAS_SYNC_CONFIG || {};
  const config = mergeSyncConfig(DEFAULT_SYNC_CONFIG, userConfig);
  const mode = String(config.mode || "auto").toLowerCase();
  const host = (window.location && window.location.hostname) || "";
  const protocol = (window.location && window.location.protocol) || "";
  const isGithubPages = host.endsWith("github.io");
  const isFileProtocol = protocol === "file:";

  if (mode === "off") {
    return { enabled: false };
  }

  if (mode === "firebase") {
    return resolveFirebaseConfig(config);
  }

  if (mode === "http") {
    return resolveHttpConfig(config);
  }

  if (mode === "local") {
    return {
      enabled: true,
      provider: "local",
      localApiUrl: config.localApiUrl || "/api/state",
      readUrl: config.localApiUrl || "/api/state"
    };
  }

  if (isGithubPages || isFileProtocol) {
    if (config.firebase && config.firebase.databaseUrl) {
      return resolveFirebaseConfig(config);
    }
    if (config.http && config.http.readUrl && config.http.writeUrl) {
      return resolveHttpConfig(config);
    }
    return { enabled: false };
  }

  return {
    enabled: true,
    provider: "local",
    localApiUrl: config.localApiUrl || "/api/state",
    readUrl: config.localApiUrl || "/api/state"
  };
}

function resolveFirebaseConfig(config) {
  const dbUrl = String(config.firebase?.databaseUrl || "").replace(/\/+$/, "");
  const path = String(config.firebase?.path || "nepas-demo/state").replace(/^\/+/, "");
  if (!dbUrl) {
    return { enabled: false };
  }
  const authToken = String(config.firebase?.authToken || "").trim();
  const authPart = authToken ? `?auth=${encodeURIComponent(authToken)}` : "";
  const url = `${dbUrl}/${path}.json${authPart}`;
  return {
    enabled: true,
    provider: "firebase",
    readUrl: url,
    firebaseWriteUrl: url
  };
}

function resolveHttpConfig(config) {
  const readUrl = String(config.http?.readUrl || "").trim();
  const writeUrl = String(config.http?.writeUrl || "").trim();
  if (!readUrl || !writeUrl) {
    return { enabled: false };
  }
  return {
    enabled: true,
    provider: "http",
    readUrl,
    httpWriteUrl: writeUrl,
    httpWriteMethod: String(config.http?.writeMethod || "POST").toUpperCase(),
    httpHeaders: config.http?.headers || {}
  };
}

function mergeSyncConfig(base, overrides) {
  return {
    ...base,
    ...overrides,
    firebase: { ...base.firebase, ...(overrides.firebase || {}) },
    http: { ...base.http, ...(overrides.http || {}) }
  };
}

function mergeSharedState(remoteShared, localShared) {
  const merged = { ...remoteShared, ...localShared };

  merged.users = mergeUsersByUsername(remoteShared.users || [], localShared.users || []);
  merged.cases = mergeRecordsById(remoteShared.cases || [], localShared.cases || [], "caseId");
  merged.staffReports = mergeModeratedRecords(remoteShared.staffReports || [], localShared.staffReports || [], "id");
  merged.archiveAccessRequests = mergeModeratedRecords(remoteShared.archiveAccessRequests || [], localShared.archiveAccessRequests || [], "id");
  merged.assignmentSubmissions = mergeModeratedRecords(remoteShared.assignmentSubmissions || [], localShared.assignmentSubmissions || [], "id");
  merged.trainingMaterials = mergeRecordsById(remoteShared.trainingMaterials || [], localShared.trainingMaterials || [], "id");
  merged.trainingSubmissions = mergeModeratedRecords(remoteShared.trainingSubmissions || [], localShared.trainingSubmissions || [], "id");
  merged.trainingUpdates = mergeRecordsById(remoteShared.trainingUpdates || [], localShared.trainingUpdates || [], "id");
  merged.trainings = mergeRecordsById(remoteShared.trainings || [], localShared.trainings || [], "id");
  merged.notifications = mergeNotifications(remoteShared.notifications || [], localShared.notifications || []);
  merged.activity = mergeActivity(remoteShared.activity || [], localShared.activity || []);
  merged.sequence = Math.max(Number(remoteShared.sequence || 0), Number(localShared.sequence || 0));
  merged.staffReports = removeExpiredApprovedReports(merged.staffReports || []);
  merged.notifications = normalizeNotifications(Array.isArray(merged.notifications) ? merged.notifications : []);

  return merged;
}

function mergeModeratedRecords(remoteList, localList, idKey) {
  const byId = new Map();
  const upsert = (item) => {
    if (!item || !item[idKey]) {
      return;
    }
    const key = String(item[idKey]);
    const existing = byId.get(key);
    if (!existing) {
      byId.set(key, item);
      return;
    }
    byId.set(key, pickLatestModeratedRecord(existing, item));
  };
  remoteList.forEach(upsert);
  localList.forEach(upsert);
  return Array.from(byId.values());
}

function mergeNotifications(remoteList, localList) {
  const byId = new Map();
  const put = (n) => {
    if (!n || !n.id) {
      return;
    }
    const key = String(n.id);
    const existing = byId.get(key);
    if (!existing) {
      byId.set(key, n);
      return;
    }
    byId.set(key, pickLatestNotification(existing, n));
  };
  remoteList.forEach(put);
  localList.forEach(put);
  return normalizeNotifications(Array.from(byId.values()));
}

function pickLatestNotification(a, b) {
  const aRead = !!a?.readAt;
  const bRead = !!b?.readAt;
  if (aRead && !bRead) {
    return { ...b, ...a };
  }
  if (bRead && !aRead) {
    return { ...a, ...b };
  }
  const av = getModeratedRecordVersion(a);
  const bv = getModeratedRecordVersion(b);
  return bv >= av ? b : a;
}

function normalizeNotifications(list) {
  return (list || [])
    .filter((n) => n && typeof n === "object" && n.id)
    .map((n) => ({
      ...n,
      id: String(n.id),
      toUsername: String(n.toUsername || "").trim().toLowerCase(),
      message: String(n.message || ""),
      ts: String(n.ts || nowISO()),
      readAt: String(n.readAt || ""),
      updatedAt: String(n.updatedAt || n.readAt || n.ts || nowISO())
    }));
}

function pickLatestModeratedRecord(a, b) {
  const aDeleted = !!a?.deletedAt;
  const bDeleted = !!b?.deletedAt;
  if (aDeleted && !bDeleted) {
    return a;
  }
  if (bDeleted && !aDeleted) {
    return b;
  }

  const av = getModeratedRecordVersion(a);
  const bv = getModeratedRecordVersion(b);
  if (bv > av) {
    return b;
  }
  if (av > bv) {
    return a;
  }

  const aApproved = String(a?.status || "") === "Approved";
  const bApproved = String(b?.status || "") === "Approved";
  if (aApproved && !bApproved) {
    return a;
  }
  if (bApproved && !aApproved) {
    return b;
  }
  return b;
}

function getModeratedRecordVersion(item) {
  const times = [
    item?.updatedAt,
    item?.approvedAt,
    item?.submittedAt,
    item?.ts,
    item?.createdAt
  ];
  let max = 0;
  times.forEach((t) => {
    const v = new Date(String(t || "")).getTime();
    if (Number.isFinite(v) && v > max) {
      max = v;
    }
  });
  return max;
}

function mergeUsersByUsername(remoteUsers, localUsers) {
  const byUsername = new Map();
  remoteUsers.forEach((u) => {
    if (u && u.username) byUsername.set(String(u.username).trim(), u);
  });
  localUsers.forEach((u) => {
    if (u && u.username) byUsername.set(String(u.username).trim(), u);
  });
  return Array.from(byUsername.values());
}

function mergeRecordsById(remoteList, localList, idKey) {
  const byId = new Map();
  remoteList.forEach((item) => {
    if (item && item[idKey]) byId.set(String(item[idKey]), item);
  });
  localList.forEach((item) => {
    if (item && item[idKey]) byId.set(String(item[idKey]), item);
  });
  return Array.from(byId.values());
}

function mergeActivity(remoteActivity, localActivity) {
  const byKey = new Map();
  [...remoteActivity, ...localActivity].forEach((a) => {
    if (!a) return;
    const key = `${a.ts || ""}|${a.caseId || ""}|${a.action || ""}|${a.user || ""}`;
    byKey.set(key, { ...a, location: String(a.location || "") });
  });
  return Array.from(byKey.values()).sort((a, b) => String(a.ts || "").localeCompare(String(b.ts || "")));
}

function withNoCache(url) {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}_t=${Date.now()}`;
}

function normalizeCounty(county) {
  if (!county) {
    return county;
  }

  const map = {
    "busia": "Busia County",
    "bungoma": "Bungoma County",
    "transnzoia": "Transnzoia County",
    "trans nzoia": "Transnzoia County",
    "kakamega": "Kakamega County",
    "nandi": "Nandi County",
    "kisii": "Kisii County",
    "migori": "Migori County",
    "kericho": "Kericho County",
    "bomet": "Bomet County",
    "nakuru": "Nakuru County",
    "muranga": "Muranga County",
    "murang'a": "Muranga County",
    "kiambu": "Kiambu County",
    "nairobi": "Nairobi County",
    "kajiado": "Kajiado County",
    "machakos": "Machakos County",
    "kitui": "Kitui County",
    "makueni": "Makueni County",
    "taita taveta": "Taita Taveta County",
    "kwale": "Kwale County",
    "kilifi": "Kilifi County"
  };

  const trimmed = county.trim();
  const key = trimmed.replace(/county/gi, "").trim().toLowerCase();
  return map[key] || trimmed;
}

function isTrainer(user) {
  return !!user && user.username === "susannah.leppanen";
}

function canPublishTrainingUpdates(user) {
  return !!user && user.username === "maxwel.papai";
}

function severityBadge(severity) {
  return `<span class="status ${severity}">${title(severity)}</span>`;
}

function title(value) {
  if (!value) {
    return "-";
  }
  return value
    .replace(/_/g, " ")
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function nowISO() {
  return new Date().toISOString();
}

function formatDateTime(iso) {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) {
    return "-";
  }
  return dt.toLocaleString();
}

function setDefaultIntakeDateTime() {
  const input = intakeForm ? intakeForm.querySelector("input[name='registrationDateTime']") : null;
  if (!input || input.value) {
    return;
  }

  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  input.value = local;
}

function handleShowPassword() {
  if (!passwordInput || !showPassword) {
    return;
  }
  passwordInput.type = showPassword.checked ? "text" : "password";
}

function ensureCaptchaEnabled() {
  if (!captchaWrap) {
    return;
  }
  captchaWrap.hidden = false;
  createCaptcha();
}

function createCaptcha() {
  if (!captchaQuestion || !captchaAnswer) {
    return;
  }
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;
  captchaExpected = a + b;
  captchaQuestion.textContent = `${a} + ${b} = ?`;
  captchaAnswer.value = "";
}

function toggleAssistant() {
  if (!assistantPanel) {
    return;
  }
  assistantPanel.hidden = !assistantPanel.hidden;
  if (!assistantPanel.hidden && assistantInput) {
    assistantInput.focus();
  }
  if (!assistantPanel.hidden) {
    pushAssistantSystemInsights();
  }
}

function closeAssistant() {
  if (!assistantPanel) {
    return;
  }
  assistantPanel.hidden = true;
}

function handleAssistantSubmit(event) {
  event.preventDefault();
  const text = String(assistantInput?.value || "").trim();
  if (!text || !assistantMessages) {
    return;
  }

  appendAssistantMessage("user", text);
  if (assistantInput) assistantInput.value = "";
  const reply = assistantReply(text);
  appendAssistantMessage("bot", reply);
}

function appendAssistantMessage(kind, text) {
  if (!assistantMessages) {
    return;
  }
  const node = document.createElement("div");
  node.className = `assistant-msg ${kind}`;
  node.textContent = text;
  assistantMessages.appendChild(node);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function assistantReply(text) {
  const t = String(text || "").toLowerCase();
  const caseMatch = t.match(/(nep-\d{4}-\d{4})/i);
  if (caseMatch) {
    const caseId = String(caseMatch[1] || "").toUpperCase();
    const c = findCase(caseId);
    if (c) {
      const insights = c.screeningInsights || buildScreeningInsights(c.assessmentScreening || c.intakeScreening || {});
      return `AI Case Insight ${c.caseId}: Severity ${title(c.severity)}. Communication: ${insights.communicationRisk}. Social: ${insights.socialRisk}. Motor: ${insights.motorRisk}. Recommended action: ${insights.recommendation}.`;
    }
    return `I could not find case ${caseId}. Check the case ID and try again.`;
  }
  if (t.includes("missed follow") || t.includes("missed appointment")) {
    const now = Date.now();
    const missed = (state.cases || []).filter((c) => {
      const logs = Array.isArray(c.followups) ? c.followups : [];
      const ts = logs.length ? new Date(String(logs[logs.length - 1]?.ts || "")).getTime() : new Date(String(c.updatedAt || "")).getTime();
      return Number.isFinite(ts) && (now - ts) > 30 * 24 * 60 * 60 * 1000 && c.stage !== "closed";
    });
    return `AI Follow-up Alert: ${missed.length} case(s) have missed follow-up for 30+ days. Prioritize outreach and caregiver engagement.`;
  }
  if (t.includes("predict") || t.includes("risk")) {
    const high = (state.cases || []).filter((c) => c.severity === "severe" && c.stage !== "closed").length;
    return `AI Risk Forecast: ${high} active severe case(s) are likely to need immediate referral follow-up.`;
  }
  if (t.includes("login") || t.includes("2fa") || t.includes("otp")) {
    return "Use username and password first, then enter your registered email and 4-digit OTP. If locked, contact Maxwel or Steve for reset.";
  }
  if (t.includes("intake") || t.includes("register") || t.includes("onboard")) {
    return "Go to Client Intake, fill client name, date of birth, county, location, and screening questions. System will assign case ID automatically.";
  }
  if (t.includes("assessment") || t.includes("score")) {
    return "In Assessment, select case ID and complete clinical plus screening scores. Severe composite score auto-triggers escalation.";
  }
  if (t.includes("referral") || t.includes("escalation")) {
    return "Severe cases move to External Referral with facility and escort timeline. Referral tracking is role-restricted.";
  }
  if (t.includes("report") || t.includes("assignment") || t.includes("upload")) {
    return "Use Reports tab to submit reports and assignments. Approvals are visible to Maxwel and Susannah; approved items remain approved after sync.";
  }
  if (t.includes("training") || t.includes("material")) {
    return "Training tab shows ongoing/upcoming sessions. Maxwel uploads learning materials and updates; staff can download active files.";
  }
  if (t.includes("help") || t.includes("support")) {
    return "Use the green Help button to open WhatsApp chat with Maxwel directly.";
  }
  return "I can help with login, intake, assessment, escalation, referral tracking, reports, and training. Ask a specific question.";
}

function pushAssistantScreeningSuggestion(caseId, source, severity, insights) {
  if (!assistantMessages) {
    return;
  }
  const message =
    `${source} AI Result (${caseId})\n` +
    `Communication Delay: ${insights.communicationRisk}\n` +
    `Social Interaction: ${insights.socialRisk}\n` +
    `Motor Skills: ${insights.motorRisk}\n` +
    `Overall Severity: ${title(severity)}\n` +
    `Recommendation: ${insights.recommendation}`;
  appendAssistantMessage("bot", message);
  if (assistantPanel) {
    assistantPanel.hidden = false;
  }
}

function setupRealtimeScoringAssist() {
  if (intakeForm) {
    const screeningFields = intakeForm.querySelectorAll(
      "select[name='screenComm'], select[name='screenBehavior'], select[name='screenFunction'], select[name='screenCaregiver']"
    );
    screeningFields.forEach((field) => {
      field.addEventListener("change", () => {
        updateRealtimeSuggestion("intake");
      });
      field.addEventListener("input", () => {
        updateRealtimeSuggestion("intake");
      });
    });
  }

  if (assessmentForm) {
    const fields = assessmentForm.querySelectorAll(
      "select[name='caseId'], input[name='score'], select[name='screenComm'], select[name='screenBehavior'], select[name='screenFunction'], select[name='screenCaregiver']"
    );
    fields.forEach((field) => {
      field.addEventListener("change", () => {
        updateRealtimeSuggestion("assessment");
      });
      field.addEventListener("input", () => {
        updateRealtimeSuggestion("assessment");
      });
    });
  }
}

function updateRealtimeSuggestion(context) {
  const payload = getRealtimeScoringPayload(context);
  if (!assistantMessages) {
    return;
  }

  if (!payload) {
    clearRealtimeSuggestion(context);
    return;
  }

  const id = context === "intake" ? "assistantRealtimeIntake" : "assistantRealtimeAssessment";
  let node = document.getElementById(id);
  if (!node) {
    node = document.createElement("div");
    node.id = id;
    node.className = "assistant-msg bot";
    assistantMessages.appendChild(node);
  }

  const lines = [
    `${payload.source} (Ready Before Submit${payload.caseId ? `: ${payload.caseId}` : ""})`,
    `Communication Delay: ${payload.insights.communicationRisk}`,
    `Social Interaction: ${payload.insights.socialRisk}`,
    `Motor Skills: ${payload.insights.motorRisk}`,
    `Overall Severity: ${title(payload.severity)}`,
    `AI Recommended Next Step: ${payload.nextStep}`
  ];
  node.textContent = lines.join("\n");

  if (assistantPanel) {
    assistantPanel.hidden = false;
  }
  if (assistantMessages) {
    assistantMessages.scrollTop = assistantMessages.scrollHeight;
  }
}

function getRealtimeScoringPayload(context) {
  const form = context === "intake" ? intakeForm : assessmentForm;
  if (!form) {
    return null;
  }

  const formData = new FormData(form);
  const rawValues = [
    formData.get("screenComm"),
    formData.get("screenBehavior"),
    formData.get("screenFunction"),
    formData.get("screenCaregiver")
  ].map((v) => String(v ?? "").trim());
  const allScreeningCaptured = rawValues.every((v) => v !== "");
  if (!allScreeningCaptured) {
    return null;
  }

  const screening = readScreeningFromForm(formData);
  const screeningScore = totalScreeningScore(screening);
  const insights = buildScreeningInsights(screening);
  const clinical = context === "assessment" ? Number(formData.get("score") || 0) : 0;
  const rawClinical = context === "assessment" ? String(formData.get("score") || "").trim() : "";
  const caseId = context === "assessment" ? String(formData.get("caseId") || "").trim() : "";
  if (context === "assessment" && (!caseId || !rawClinical || !Number.isFinite(clinical) || clinical < 1 || clinical > 9)) {
    return null;
  }

  const severity = deriveSeverityFromComposite(screeningScore, clinical);
  const nextStep = buildPreSubmitNextStep(context, severity, insights);
  return {
    source: context === "assessment" ? "Assessment Screening AI Result" : "Intake Screening AI Result",
    caseId: caseId || "",
    severity,
    insights,
    nextStep
  };
}

function clearRealtimeSuggestion(context) {
  if (!assistantMessages) {
    return;
  }
  const id = context === "intake" ? "assistantRealtimeIntake" : "assistantRealtimeAssessment";
  const node = document.getElementById(id);
  if (node) {
    node.remove();
  }
}

function buildPreSubmitNextStep(context, severity, insights) {
  const pathway = recommendationForSeverity(severity);
  if (context === "intake") {
    if (severity === "severe") {
      const countyField = intakeForm ? intakeForm.querySelector("select[name='county']") : null;
      const county = normalizeCounty(String(countyField?.value || ""));
      const facility = resolveReferralFacility({ probableCondition: insights.condition }, county, severity, insights.condition) || "the mapped referral facility";
      return `Severe signs captured. Review entries, then submit to create the case and trigger direct referral to ${facility}.`;
    }
    if (severity === "moderate") {
      return `Moderate signs captured. Review entries, then submit to register the case for structured intervention and assessment follow-through. ${insights.recommendation}.`;
    }
    return `Mild signs captured. Review entries, then submit to register the case for community support and routine follow-up. ${insights.recommendation}.`;
  }

  if (severity === "severe") {
    const caseIdField = assessmentForm ? assessmentForm.querySelector("select[name='caseId']") : null;
    const selectedCase = findCase(String(caseIdField?.value || "").trim());
    const facility = resolveReferralFacility(selectedCase, selectedCase?.county || "", severity, insights.condition);
    return `Submit when ready. This assessment will auto-escalate to direct external referral to ${facility}. ${insights.recommendation}.`;
  }
  if (severity === "moderate") {
    return `Submit when ready. This case will move to intervention for structured support. ${insights.recommendation}.`;
  }
  return `Submit when ready. This case will remain on the support pathway with follow-up planning. ${pathway}.`;
}

function pushAssistantSystemInsights() {
  if (!assistantMessages) {
    return;
  }
  const severeOpen = (state.cases || []).filter((c) => c.severity === "severe" && c.stage !== "closed").length;
  const now = Date.now();
  const missed = (state.cases || []).filter((c) => {
    const logs = Array.isArray(c.followups) ? c.followups : [];
    const ts = logs.length ? new Date(String(logs[logs.length - 1]?.ts || "")).getTime() : new Date(String(c.updatedAt || "")).getTime();
    return Number.isFinite(ts) && (now - ts) > 30 * 24 * 60 * 60 * 1000 && c.stage !== "closed";
  }).length;
  const key = `${severeOpen}|${missed}|${state.cases?.length || 0}`;
  if (assistantLastInsightKey === key) {
    return;
  }
  assistantLastInsightKey = key;
  appendAssistantMessage(
    "bot",
    `NEPAS Assist Smart Brief:\nHigh-risk open cases: ${severeOpen}\nMissed follow-ups (30+ days): ${missed}\nAsk me: "analyze case NEP-2026-0001"`
  );
}
