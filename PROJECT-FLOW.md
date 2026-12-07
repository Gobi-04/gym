# FITGUIDE — Project Flow & File-by-File Guide (Thanglish)

Indha document FITGUIDE project-la **endha file enna velai seyyudhu, endha function use aagudhu, frontend-backend eppadi connect aagudhu, MySQL-la data eppadi store aagudhu** nu codebase-la irukkira implementation base panni explain pannudhu.

> **Scope:** Main/active app `frontend/` + `backend/` folders-la irukku. `node_modules/`, `dist/` build output, lockfile-kulla irukkira dependency source code ellam project-oda own business logic illa; adhanala ovvoru dependency-um inga explain pannala. Image/video files-ku functions kedaiyaadhu; avanga use-um asset folders-um keezha list pannirukkom. Repo-la irukkira older `react/` files-um separate-aa note pannirukkom.

## 1. Oru line-la architecture

```text
Browser (React UI)
    │  HTTP + JSON (fetch)
    ▼
Vite frontend: http://localhost:5173 (member) / :5174 (admin UI mode)
    │
    ▼
Express / Node backend: http://localhost:5001
    │  mysql2/promise + parameterized SQL
    ▼
MySQL database: gym_db
```

- **React** screens/components render pannum; form inputs, tabs, modal, dashboard state-ai manage pannum.
- **Vite** frontend dev server/build tool.
- **`frontend/src/services/api.js`**-la irukkira methods `fetch()` moolama backend endpoint-ku request anuppum.
- **Express** request-ai `server.js`-la middleware-kku appuram correct route file-kku anuppum.
- **Route handler** input validate panni `config/db.js` pool moolama SQL run pannum.
- **MySQL** rows-ai save/read pannitu, backend JSON response anuppum; frontend response base panni UI update pannum.
- `localStorage` browser-la local data/session preferences store pannum. Adhu MySQL-oda replacement illa; app sila flows-la offline fallback-aa use pannudhu.

## 2. Run panna vendiya flow

Project/repository root = `gym/`.

1. MySQL service (udharanama XAMPP MySQL) start pannunga.
2. `backend/.env.example`-ai paathu, local `backend/.env`-la ungaloda DB settings set pannunga. `.env` secret/local config; adhai share/commit panna koodadhu.
3. Tables + seed data create panna, root terminal-la:

   ```bash
   npm run db:setup
   ```

4. Backend start panna, oru terminal-la:

   ```bash
   npm run backend:dev
   ```

   Default API `http://localhost:5001/api`; health check `GET /api/health`.

5. Member site start panna innoru terminal-la:

   ```bash
   npm run dev
   ```

   Vite default URL `http://localhost:5173`.

6. Admin UI mode-oda separate Vite port start panna:

   ```bash
   npm run admin
   ```

   URL `http://localhost:5174`.

**Important:** Port `5174`-la open aanaal `App.jsx` admin routes render pannum. Idhu separate admin frontend build illa; ore React app current browser port paarthu admin/member route set select pannudhu.

## 3. Main user flows — request-la irundhu DB varaikkum

### 3.1 New member signup, membership, demo payment

1. Landing page-la **JOIN NOW** click pannina `/login?mode=signup` open aagum. `App.jsx` idhai `Payment` signup screen-aa render pannum.
2. `Payment.jsx`-oda `handleChange()` form data update/normalize pannum; `handleSubmit()` password match, phone format, rules acceptance check pannum.
3. `handleSubmit()` `api.register()` call pannum.
4. `api.register()` `POST /api/auth/register`-ku JSON anuppum.
5. `server.js` request-ai `/api/auth` router-kku mount pannirukkum; `routes/auth.js` registration handler `users`-la account create pannum; `fitness_profiles`-la default profile-um create pannum. SQL transaction use panni success aana commit pannum.
6. Account create aanadhukku appuram member plan select pannuvaar; `Payment.jsx` `handlePay()` selected plan/amount/payment-method-ai `api.activateMembership()`-ku anuppum.
7. `POST /api/auth/membership` user-ai lock/check panni `memberships`-la membership row-um `payments`-la payment row-um transaction-kulla create pannum.
8. **Payment real gateway payment illa.** “Demo pay” UI action backend-kku success record write pannudhu; Stripe/Razorpay/UPI gateway verification code project-la illai.
9. Browser `localStorage`-la `fitguideCurrentUser` / `fitguideUsers` save aagum. Onboarding screen open pannitu goal/diet save seyyalaam.
10. `FitnessOnboarding.jsx` `api.updateFitnessProfile()` moolama `POST /api/fitness/onboarding` call pannum; backend `fitness_profiles` table-la insert/update seyyum.

### 3.2 Member login + dashboard

1. `UserLogin.jsx` `api.login()` moolama `POST /api/auth/login` call pannum.
2. `routes/auth.js` `users`-la email/phone lookup panni password compare pannum. Success aana user + latest membership + fitness profile return pannum.
3. `UserLogin.jsx` user info-ai `localStorage`-la store panni `/dashboard` navigate pannum.
4. `MemberDashboard.jsx` current user-ai localStorage-lendhu load pannum. Numeric DB user id irundha `api.getUser()` use panni `/api/auth/user/:id`-lendhu fresh user, membership, payments, profile edukkum.
5. Goal/diet update pannina `api.updateFitnessProfile()` DB profile-ai update pannum.
6. Dashboard workout/diet view innum API-lendhu dynamic-aa load aagala: workouts `MemberDashboard.jsx`-la hardcoded `weeklyPlan`-la irukku; diet `frontend/src/data/dietData.js`-la irukku. Water tracking, completion, timing, meal choice maadhiri preferences browser `localStorage`/React state-la irukku.

### 3.3 Contact form

1. `Contact.jsx`-la `handleSubmit()` form values-ai `api.submitContact()`-ku kodukkum.
2. `api.submitContact()` `POST /api/contact` call pannum.
3. `routes/contact.js` `contact_inquiries` table-la insert pannum.
4. Backend reach aagala-na Contact component enquiry-ai `fitguideEnquiries` key-la localStorage-la save pannum; indha fallback DB-kku sync aagumnu guarantee illa.
5. Admin enquiry screen DB route `GET /api/admin/inquiries` use pannum; local fallback-la irukkira enquiry-kal browser same-origin/localStorage access irundha mattum theriyalaam.

### 3.4 Admin screens

1. Port `5174`-la app open pannina `App.jsx` `AdminPortal`-ai render pannum.
2. Dashboard load aana `AdminPortal.jsx` members/payments API call pannum; sila admin child screens-um direct-aa API call pannum.
3. Member, plan, payment, workout, diet, enquiry data-oda actual DB CRUD endpoints `backend/routes/admin.js`-la irukku.
4. **Current UI/backend integration ellaa screen-layum complete illa:** admin workout/diet screens local mock/state use pannudhu; sign-in screen backend login API call pannala. Details “Current implementation-la gavanikka vendiyavai” section-la irukku.

## 4. Frontend file-by-file

### 4.1 App entry, routing, shared API/data

| File | Enna use? / function(s) |
|---|---|
| `frontend/index.html` | Vite serve seyyum HTML shell; `#root` mount point, `/src/main.jsx` entry script. Browser tab title/favicon-um inga. |
| `frontend/vite.config.js` | Vite config; React plugin enable pannum, duplicate React/ReactDOM module resolution avoid panna `dedupe` set pannum. |
| `frontend/src/main.jsx` | React start point. `ReactDOM.createRoot()` root element-la app mount pannum; `BrowserRouter` route support kudukkum; `index.css` load pannum. |
| `frontend/src/App.jsx` | Route/component composition. `LoginPage()` query `mode=signup` irundha `Payment` signup, illena `UserLogin` kaattum. `LandingPage()` public Navbar/Hero/About/Coaches/Membership/Reviews/Contact/Footer compose pannum. `App()` port `5174`-aa check panni admin route set; matra port-la member/public route set seyyum. Default `*` route landing page. |
| `frontend/src/services/api.js` | Frontend-backend HTTP client layer; `API_BASE_URL` = `http://localhost:5001/api`. Ovvoru `api` async method `fetch()` request, JSON parse, `res.ok` fail-na error throw, success-na data return seyyum. API method list Section 6-la. |
| `frontend/src/data/dietData.js` | Member diet plans, daily workout/meal synergy, meal-option selector data. `getDynamicMealOptions(meal, goal, diet, day)` current meal/goal/diet/day base panni UI-kku meal option list return seyyum. Indha data ippodhu DB-lendhu fetch aagavillai. |
| `frontend/src/utils/localAuth.js` | Tracked file; ippodhu empty, export/function illai; active app imports pannala. |

### 4.2 Public website components

| File | Enna use? / function(s) |
|---|---|
| `frontend/src/components/Navbar.jsx` | Logo, page anchors, Login/Join links render pannum. React Router `Link` login/signup navigation-kku. |
| `frontend/src/components/Hero.jsx` | Landing page hero title, CTA, athlete image render pannum; CTA membership section anchor-kku pogum. |
| `frontend/src/components/About.jsx` | About content + 3 feature cards render pannum. `features` local array map panni card create pannum. |
| `frontend/src/components/Coaches.jsx` | Coaches static profile data + hover/click card selection. `handleHover()` 120ms delay-oda coach select; `cancelHover()` timeout cancel; `useEffect()` unmount cleanup; selected coach base-la grid column size calculate pannum. |
| `frontend/src/components/Membership.jsx` | Public membership pricing cards render pannum. `handleJoin(plan)` ippo selection alert mattum; actual signup flow illa. Real signup link Navbar JOIN NOW. |
| `frontend/src/components/Reviews.jsx` | Default reviews + browser-local custom reviews. `handleSubmitReview()` name/message validate panni review add pannum; `fitguide-public-reviews` localStorage-la save pannum. Backend/API call illai. |
| `frontend/src/components/Contact.jsx` | Contact form/info render pannum. `handleChange()` controlled form state update; `handleSubmit()` backend enquiry submit panni failure-na localStorage fallback seyyum. |
| `frontend/src/components/Footer.jsx` | Footer branding, social placeholder links, address/opening hours/contact display; backend interaction illai. |

### 4.3 Login, signup, onboarding

| File | Enna use? / function(s) |
|---|---|
| `frontend/src/components/UserLogin.jsx` | Member sign-in form. `getUsers()` / `findUser()` local fallback account lookup. `handleInputChange()` input state/error reset. `handleLoginSubmit()` backend login try pannum; selected backend errors user-kku kaattum; sila error/offline cases-la localStorage fallback try pannum; success-na current user save panni dashboard navigate pannum. |
| `frontend/src/components/Payment.jsx` | Signup → plan → demo payment → done steps + embedded login tab. `getUsers()`, `saveUsers()`, `findUser()` browser demo fallback. `switchTab()` tab/error state; `handleChange()` name/phone/email input normalize; `handleSubmit()` signup validate + `api.register()`; `handlePay()` `api.activateMembership()` call panni local session create; `handleLoginChange()`/`handleLogin()` embedded login; `chosenPlan` current plan lookup. Payment provider integrate pannala. |
| `frontend/src/components/FitnessOnboarding.jsx` | Fitness goal/diet select UI. `normalizeGoal()` UI goal ids-ai app’s display ids-kku map pannum. `handleGoalSelect()` / `handleDietChange()` React state + localStorage update. `handleContinue()` profile local-la save, `api.updateFitnessProfile()` moolama DB sync try panni dashboard navigate pannum. |

### 4.4 Member area

| File | Enna use? / function(s) |
|---|---|
| `frontend/src/components/MemberDashboard.jsx` | **`App.jsx` use pannura active member portal.** Route/menu, dashboard, workouts, diet, membership/payment, profile-like widgets ellam periya component-la irukku. `getEmbedUrl()` YouTube URL-ai embed URL-aa maathum; `VideoPlayer()` full video/iframe; `HoverPreview()` muted preview; `ex()` workout object create; `weeklyPlan`/`days` static schedule; `MENU_PATHS`/`PATH_TO_MENU` URL/menu mapping. `MemberDashboard()` React state, path changes, current-user fetch (`api.getUser`), goal/diet sync (`api.updateFitnessProfile`), logout, workout detail, meal choice (`handleSelectMealOption`, `handleCycleOption`, `handleHoverMealOption`), workout timing (`handleWorkoutTimingChange`), BMI/height/weight, water intake/target (`handleSaveTarget`, `handleSetExactIntake`, `handleAddCustomAmount`, `handleAddWater`, `handleSetGlasses`, `handleResetWater`), workout completion (`toggleComplete`), detail open/back (`openWorkout`, `goBack`), and receipt display manage pannum. Workout/diet actual DB endpoints use pannala. |
| `frontend/src/components/MembershipPayments.jsx` | Alternate/separate membership/payment view implementation. Plan/receipt values mostly current user + locally calculated values; `window.print()` browser print-to-PDF; payment history DB API fetch illai. `MemberDashboard.jsx`-la import aagavillai. |
| `frontend/src/components/MyWorkouts.jsx` | Simple static weekly workout list; Sunday rest message; workout select callback. `MemberDashboard.jsx` active implementation use pannala. |
| `frontend/src/components/MyDietPlan.jsx` | Props-la kudukkira static diet data render pannum; diet/day toggles. Active `MemberDashboard.jsx` import pannala. |
| `frontend/src/components/WorkoutDetail.jsx` | Props workout instructions/stats display + completed callback; video button UI mattum. Active `MemberDashboard.jsx` import pannala. |

### 4.5 Member subcomponents / alternate refactor

Indha files `components/member/`-la irukkira smaller/alternate UI implementation. `App.jsx` direct-aa main `MemberDashboard.jsx`-ai mount pannudhu; indha files main route-la direct imports aagavillai.

| File | Enna use? / function(s) |
|---|---|
| `frontend/src/components/member/MemberDashboardView.jsx` | Dashboard welcome panel render; button `setActiveMenu("My Workouts")` call pannum. |
| `frontend/src/components/member/MemberDietPlan.jsx` | `days`, selected diet/day, `dietPlanData` props use panni meals render pannum. |
| `frontend/src/components/member/MemberMembership.jsx` | Membership card/history/renewal package/receipt section render; `setViewReceipt()`-ai parent-kku delegate pannum. |
| `frontend/src/components/member/MemberWorkouts.jsx` | Workout list/detail UI. `openWorkout()` detail select, `goBack()` list-kku return; props callbacks use panni active day, video preview, completion state manage pannum. |
| `frontend/src/components/member/dashboardHelpers.jsx` | Shared components/data. `getEmbedUrl()` YouTube URL parse; `VideoPlayer()` full video; `HoverPreview()` muted preview; `SAMPLE_VIDEO`, local `dietPlanData`, `workoutsData`, `days` export pannum. Ippodhu main `MemberDashboard.jsx`-oda duplicate implementation irukku. |

### 4.6 Admin components

| File | Enna use? / function(s) |
|---|---|
| `frontend/src/components/AdminPortal.jsx` | Admin shell/auth UI state, menu, child screens compose pannum. `handleUpdateProfile()` profile save; `handleSelectMenu()` section validate/save; `loadData()` members/payments fetch with local members fallback; `handleLogout()` browser token remove. `useEffect()` auth/menu maariyappo data reload pannum. |
| `frontend/src/components/admin/AdminSignIn.jsx` | Admin login form, remember me storage mode, password visibility/error. `handleSubmit()` hardcoded email/password compare pannitu browser token store seyyum; **backend `/api/admin/login` call pannala.** |
| `frontend/src/components/admin/AdminSidebar.jsx` | Menu items render; clicks parent `onSelectMenu`, logout `onLogout` callback. |
| `frontend/src/components/admin/AdminOverview.jsx` | Dashboard statistics/list render. `formatDate()`, `formatGoal()`, `formatDiet()` display conversion; `useEffect()` members/payments/plans fetch try; `useMemo()` member/payment normalization, totals, renewal window, recent rows, plan distribution calculate pannum. |
| `frontend/src/components/admin/AdminMembers.jsx` | Member list/search/filter/view/edit/delete UI. `formatGoal()`, `formatDiet()`, `formatDate()` display conversion; `normalizeMember()` DB/local row-ai UI shape-aa maathum; `filteredMembers` filter apply pannum; `saveMemberList()` React state + browser storage update; `handleSaveEdit()`, `handleToggleStatus()`, `handleQuickRenew()`, `handleDeleteMember()` member action handle panni API call try pannum. |
| `frontend/src/components/admin/AdminPayments.jsx` | Admin plans, payment history, member renewal UI. `formatDate()`; `normalizeTransaction()`; `normalizePlan()` DB response-ai UI model-aa maathum; `loadAll()` plans/payments/members fetch; `plansWithCounts`, `activeExpiredList`, `upcomingRenewalsList`, `filteredTransactions` derived views; `handleStatusChange()` payment status API update; `handleSavePlan()` plan create/update API. |
| `frontend/src/components/admin/AdminEnquiries.jsx` | Enquiry list/search/modal/delete. `formatDateTime()` timestamp display; `showToast()` notification; effect `api.getAdminInquiries()` call, error-na local enquiry fallback; `filteredEnquiries` search; `handleDelete()` API delete/local fallback. |
| `frontend/src/components/admin/AdminWorkouts.jsx` | Workout schedule UI. `initialSchedules`, days, categories local data; saved schedules `fitguideAdminSchedules_v2` localStorage-lendhu load/save. `showToast()` notification, `persistSchedules()` local save; `handleSaveWorkoutName()`, `handleClearDay()`, `handleDeleteExercise()`, `handleSaveExerciseModal()` local schedule edit. `handleAssignToMembers()` success-style toast mattum kaattudhu; actual member assignment/API call illa. Backend workout endpoints irundhaalum indha component use pannala; changes MySQL-kku pogadhu. |
| `frontend/src/components/admin/AdminDiet.jsx` | Diet editor UI. `createWeeklyMeals()` / `initialMeals` local meal data; `EditMealModal` + `AddMealModal` form/image upload (`handleChange()`, `handleImageUpload()`); parent `currentMeals()`, `currentHydration()`, `showSaved()`, `handleEditSave()`, `handleAddSave()`, `handleDelete()`, `handleSaveHydration()` local React state update pannum. Ippodhu API/localStorage persistence integration theriyala; refresh aana edits reset aagalaam. |
| `frontend/src/components/admin/AdminSettings.jsx` | Admin profile/avatar/password form UI. `handleImageChange()` image-ai base64 data URL-aa read panni profile callback; `handleSubmit()` profile save callback. Password fields UI mattum; backend password update endpoint illai, password state save/verify aagavillai. |

### 4.7 Stylesheets — style purpose

CSS files functions alla; UI layout, colors, responsive behavior, forms, cards, modal styling define pannum.

| CSS file | Style seyyura UI |
|---|---|
| `frontend/src/App.css` | App/root-level layout styles. |
| `frontend/src/index.css` | Global font, colors, reset, body/anchor defaults. |
| `frontend/src/styles/Navbar.css` | Header/navigation/brand/buttons. |
| `frontend/src/styles/Hero.css` | Landing hero content/image. |
| `frontend/src/styles/About.css` | About section/features. |
| `frontend/src/styles/Coaches.css` | Coach cards/expandable layout. |
| `frontend/src/styles/Membership.css` | Public plans/pricing cards. |
| `frontend/src/styles/Reviews.css` | Review cards/form/rating. |
| `frontend/src/styles/Contact.css` | Contact form and contact information. |
| `frontend/src/styles/Footer.css` | Footer columns/social/contact. |
| `frontend/src/styles/Payment.css` | Member login, signup, plan/payment step screens. |
| `frontend/src/styles/FitnessOnboarding.css` | Fitness goal/diet onboarding. |
| `frontend/src/styles/MemberDashboard.css` | Member dashboard/workouts/diet/membership detail UI and related legacy views. |
| `frontend/src/styles/AdminPortal.css` | Admin shell, main viewport, toolbar/layout. |
| `frontend/src/styles/AdminSignIn.css` | Admin login screen. |
| `frontend/src/styles/AdminSidebar.css` | Admin left navigation. |
| `frontend/src/styles/AdminOverview.css` | Admin summary/dashboard widgets. |
| `frontend/src/styles/AdminMembers.css` | Member list/table/filter/modal. |
| `frontend/src/styles/AdminPayments.css` | Admin plan/payment/receipt screens. |
| `frontend/src/styles/AdminEnquiries.css` | Enquiry list/search/modal. |
| `frontend/src/styles/AdminWorkouts.css` | Admin workout schedule editor. |
| `frontend/src/styles/AdminDiet.css` | Admin diet editor/modals. |
| `frontend/src/styles/AdminSettings.css` | Admin settings/profile form. |

### 4.8 Frontend images and public media

Image/video asset files executable code illa; components/data-la path/reference kuduthaa browser display/play pannum.

- `frontend/src/assets/`: bundled/imported assets. `gym-logo.png` navbar logo; `aboutimage.png`, `dumbbleimage.png` landing visuals; `hero.png` and starter `react.svg`/`vite.svg` current component imports-la use aagala; `Trainer1.png`–`Trainer4.png` coach photos (Coaches component URL string-aa reference pannudhu); `Madhu.png`, `Suresh.png`, `Nithya.png` review avatars. `meals/`-la `mon/tue/wed/thu/fri/sat/sun` days-ku `NB/ND/NL` (non-veg breakfast/dinner/lunch) matrum `VB/VD/VL` (vegetarian breakfast/dinner/lunch) meal images; sila filenames-la `(2)` suffix irukku, adhu distinct filename.
- `frontend/public/images/{mon,tue,wed,thu,fri,sat}/`: weekday workout thumbnail images.
- `frontend/public/videos/{mon,tue,wed,thu,fri,sat}/`: weekday workout demo MP4 videos. Public assets runtime-la `/images/...` / `/videos/...` base URL-la serve aagum.
- `frontend/public/favicon.svg`, `frontend/public/icons.svg`: browser favicon / SVG icon sprite.
- `frontend/src/assets/react.svg`, `frontend/src/assets/vite.svg`: starter/template graphics; FITGUIDE business flow-ku mukkiyam illa.
- `frontend/dist/`: build generate pannina output; `src/`-oda generated copy, source-aa edit panna vendam.

**Path note:** `MemberDashboard.jsx`-la workout thumbnail paths sila `public/images/...` nu start aagudhu. Vite public folder content usual-aa `/images/...` URL-la serve aagum; path mismatch irundha image browser-la load aagama irukkalaam. Video paths `/videos/...` format-la irukku.

## 5. Backend file-by-file

| File | Enna use? / function(s) |
|---|---|
| `backend/server.js` | Express app entry. `dotenv`-la `.env` load; `cors()` cross-origin dev requests allow; `express.json()` JSON body parse. `/api/auth`, `/api/contact`, `/api/fitness`, `/api/plans`, `/api/admin` routers mount. `/api/health` health response. `app.listen()` server start. |
| `backend/config/db.js` | `mysql2/promise` connection pool create/export. `.env`-lendhu host/user/password/db/port edukkum; default localhost/root/gym_db/3306; max 10 concurrent connections. Route files idhai import panni `db.query()` allathu `db.getConnection()` use pannum. |
| `backend/routes/auth.js` | Member registration, membership activation, login, user profile endpoints. Registration/membership changes transaction moolama multi-table consistency maintain pannum. `?` placeholders SQL injection risk-ai kurakka values bind pannum. |
| `backend/routes/contact.js` | `POST /` enquiry validate panni `contact_inquiries`-la insert; `GET /` all inquiries date order-la read (`GET /api/contact`). Admin UI-oda main read/delete interface `routes/admin.js`. |
| `backend/routes/fitness.js` | `POST /onboarding` user goal/diet-ai unique `user_id`-oda insert/update (`POST /api/fitness/onboarding`); `GET /:userId` profile read (`GET /api/fitness/:userId`); record illa-na default profile response. |
| `backend/routes/plans.js` | `GET /` public membership plans-ai price order-la DB-lendhu return pannum. |
| `backend/routes/admin.js` | Admin login, overview stats, members/plans/payments/workouts/categories/diets/inquiries CRUD endpoints. Section 6-la endpoints. |
| `backend/database/schema.sql` | `gym_db` create/use, 9 tables create, foreign keys/enum/defaults define, default admin/plans/workout categories/sample workouts/diets seed. |
| `backend/database/init-db.js` | `npm run db:setup` entry. `setupDatabase()` MySQL-ku DB select pannama connect, `schema.sql` read, multiple statements execute, status/error print, connection close; failure-na exit code 1. |
| `backend/utils/password.js` | Tracked file aanaalum ippodhu empty; export illa, code-la import/use pannala. Password hashing utility nu assume panna koodadhu. |
| `backend/.env.example` | Local backend environment variables example (`PORT`, DB host/port/user/password/name). Actual credentials local `.env`-la; values-ai public-aa share panna vendam. |
| `backend/package.json` | Backend scripts: `start`, `dev` (`node --watch`), `db:setup`; Express, CORS, dotenv, mysql2 dependencies declare pannum. |
| `backend/package-lock.json` | Backend npm dependency versions/graph lock; app business logic illa. |

### 5.1 Backend technology yaen?

- **Node.js**: JavaScript-la server-side code run panna.
- **Express**: HTTP server, middleware, URL/method route mapping simple-aa define panna.
- **CORS**: Frontend (`5173`/`5174`) and API (`5001`) different origins-la irukkumbodhu browser request allow panna.
- **dotenv**: DB settings source code-la hardcode pannama local `.env`-lendhu load panna.
- **mysql2/promise**: MySQL client; Promise/`async`-`await` query support; pool reuse.
- **Prepared query placeholders (`?`)**: User input-ai SQL string-kulla concatenate pannama bind panna.
- **Transactions**: Signup/member activation-la sila inserts ellam success aana commit; error aana rollback.

## 6. Frontend API methods ↔ backend routes ↔ database

Frontend API base `http://localhost:5001/api`. `api.js` method → endpoint → backend handler → mukkiya table mapping:

| Frontend method | HTTP endpoint | Backend handler / data |
|---|---|---|
| `api.register(userData)` | `POST /auth/register` | `routes/auth.js`; `users`, `fitness_profiles`; optional plan/payment branch route-la irukku, aana current signup call user account mattum anuppudhu. |
| `api.activateMembership(data)` | `POST /auth/membership` | `routes/auth.js`; `users` member validation + `memberships`, `payments` inserts. |
| `api.login(login, password)` | `POST /auth/login` | `routes/auth.js`; `users` read, `memberships` latest row + `fitness_profiles` read. |
| `api.getUser(id)` | `GET /auth/user/:id` | `routes/auth.js`; `users`, all `memberships`, all `payments`, `fitness_profiles`. |
| `api.submitContact(data)` | `POST /contact` | `routes/contact.js`; `contact_inquiries` insert. |
| `api.updateFitnessProfile(id, goal, diet)` | `POST /fitness/onboarding` | `routes/fitness.js`; `fitness_profiles` upsert. |
| `api.getPlans()` | `GET /plans` | `routes/plans.js`; `plans` read. Frontend source search-la current public `Membership.jsx`/signup plan screens hardcoded list use pannudhu; indha helper call aagala. |
| `api.adminLogin(email, password)` | `POST /admin/login` | `routes/admin.js`; admin DB/fallback credential check. Current `AdminSignIn.jsx` indha helper-ai call pannala. |
| `api.getAdminStats()` | `GET /admin/stats` | `routes/admin.js`; count/sum across `users`, `memberships`, `payments`, `contact_inquiries`. Helper define pannirukku; current frontend source-la call illai. |
| `api.getAdminMembers()` / `api.getAdminMember(id)` | `GET /admin/members`, `GET /admin/members/:id` | `routes/admin.js`; `users` + latest/all matching `memberships` + `fitness_profiles`. |
| `api.updateAdminMember(id, data)` / `api.deleteMember(id)` | `PUT/DELETE /admin/members/:id` | `routes/admin.js`; users/member data; FK cascade related memberships/payments/profile delete seyyalaam. |
| `api.getAdminPlans()` / `api.createAdminPlan(data)` / `api.updateAdminPlan(id,data)` / `api.deleteAdminPlan(id)` | `GET/POST /admin/plans`, `PUT/DELETE /admin/plans/:id` | `routes/admin.js`; `plans`. |
| `api.getAdminPayments()` / `api.updatePaymentStatus(id,status)` | `GET /admin/payments`, `PUT /admin/payments/:id` | `routes/admin.js`; `payments` + member contact fields join; status update. |
| `api.getAdminWorkouts(filters)` / `api.createAdminWorkout(data)` / `api.updateAdminWorkout(id,data)` / `api.deleteAdminWorkout(id)` | `GET/POST /admin/workouts`, `PUT/DELETE /admin/workouts/:id` | `routes/admin.js`; `workouts`; GET `category`/`day` filters; steps pipe-delimited. |
| `api.getWorkoutCategories()` | `GET /admin/workout-categories` | `routes/admin.js`; `workout_categories`. DB error aana hardcoded fallback categories response irukku. |
| `api.getAdminDietPlans(filters)` / `api.createAdminDietPlan(data)` / `api.updateAdminDietPlan(id,data)` / `api.deleteAdminDietPlan(id)` | `GET/POST /admin/diet-plans`, `PUT/DELETE /admin/diet-plans/:id` | `routes/admin.js`; `diet_plans`; optional category/diet_type/day filters. |
| `api.getAdminInquiries()` / `api.deleteAdminInquiry(id)` | `GET/DELETE /admin/inquiries`, `DELETE /admin/inquiries/:id` | `routes/admin.js`; `contact_inquiries`. |

Route prefix `server.js`-la add aagum. Udharanama `router.post('/register')` + `app.use('/api/auth', authRoutes)` = `POST /api/auth/register`.

## 7. Database detail — MySQL `gym_db`

DB create/schema/seed `backend/database/schema.sql`-la irukku. `init-db.js` adhai execute pannum. Main tables:

| Table | Enna data? / relation |
|---|---|
| `users` | Columns: `id` (auto-increment PK), `name` (VARCHAR 100, required), `email` (VARCHAR 150, required + unique), `phone` (VARCHAR 15, required + unique), `password` (VARCHAR 255, required), `role` (ENUM member/trainer/admin, default member), `created_at` (timestamp). Member/trainer/admin account inga. |
| `plans` | Columns: `id` (PK), `name` (VARCHAR 100, required + unique), `price` (DECIMAL 10,2, required), `duration_months` (INT, default 1), `description` (TEXT), `features` (TEXT), `created_at`. |
| `memberships` | Columns: `id` (PK), `user_id` (required FK), `plan_id` (nullable FK), `plan_name` (VARCHAR 100, required), `start_date`, `end_date`, `status` (ENUM active/expired/cancelled, default active), `created_at`. `users` delete aana membership cascade delete; `plans` delete aana `plan_id` null aagum. |
| `payments` | Columns: `id` (PK), `user_id` (required FK), `plan_name` (VARCHAR 100, required), `amount` (DECIMAL 10,2, required), `gst_amount` / `total_amount` (DECIMAL 10,2, default 0), `payment_method` (VARCHAR 50, default UPI), `transaction_id` / `receipt_number` (VARCHAR 100), `status` (ENUM success/pending/failed, default pending), `paid_at` (timestamp). User delete aana payment cascade delete. |
| `fitness_profiles` | Columns: `id` (PK), `user_id` (required, unique FK), `goal` (VARCHAR 100, default muscle-building), `diet` (VARCHAR 100, default non-vegetarian), `weight` / `height` (DECIMAL 5,2, nullable), `updated_at` (auto-updated timestamp). Oru user-kku oru profile; user delete aana profile cascade delete. |
| `workout_categories` | Columns: `id` (PK), `name` (VARCHAR 100, required + unique), `created_at`. |
| `workouts` | Columns: `id` (PK), `category_id` (nullable FK), `category` (VARCHAR 100, default Fat Loss), `day` (VARCHAR 10, default Mon), `name` (VARCHAR 150, required), `sets` (INT, default 3), `reps` (VARCHAR 50, default 10-12 Reps), `duration` (VARCHAR 50, default 10 Minutes), `muscle` (VARCHAR 100), `description` / `steps` (TEXT), `video_url` / `image_url` (VARCHAR 500), `created_at`. Category delete aana `category_id` null aagum. |
| `diet_plans` | Columns: `id` (PK), `category` (VARCHAR 100, default Fat Loss), `diet_type` (ENUM vegetarian/non-vegetarian, default non-vegetarian), `day` (VARCHAR 10, default Mon), `meal_type` (ENUM Breakfast/Lunch/Dinner/Snack, default Breakfast), `title` (VARCHAR 150, required), `time_slot` / `calories` (VARCHAR 50), `nutrients` / `portion_note` (TEXT), `image_url` (VARCHAR 500), `created_at`. |
| `contact_inquiries` | Columns: `id` (PK), `name` (VARCHAR 100, required), `email` (VARCHAR 150, required), `phone` (VARCHAR 20, required), `message` (TEXT, required), `created_at`. Contact form messages inga. |

### Relationships easy-aa

```text
users 1 ─── many memberships
users 1 ─── many payments
users 1 ─── 1 fitness_profiles
plans 1 ─── many memberships (plan_id nullable)
workout_categories 1 ─── many workouts (category_id nullable)
```

`diet_plans` category/diet/day values text/enum form-la irukku; `users`-oda direct FK illa. Contact enquiry-um user account-oda direct FK illa.

### Database seed data

- Admin account seed, four membership plans seed.
- Workout category seed: Fat Loss, Strength Training, Muscle Building, Weight Loss.
- Sample workouts + sample Monday diet entries seed.
- `INSERT IGNORE` / `CREATE TABLE IF NOT EXISTS` use pannradhunaala setup-ai rerun panna duplicate seed errors avoid pannum; already existing rows automatically update aagumnu artham illa.

## 8. Root-level docs/config/scripts

| File | Enna use? |
|---|---|
| `PROJECT-FLOW.md` | Indha Thanglish architecture/file-by-file/API/database guide. |
| `README-DATABASE.md` | Database setup steps, table overview, basic endpoints, XAMPP instructions. |
| `package.json` | Root shortcuts: frontend `dev/admin/build/preview`; backend `backend/backend:dev`; DB setup; install scripts. |
| `package-lock.json` | Root npm dependency lock; app logic illa. |
| `.gitignore` | Git-la track panna koodaadha local/generated files patterns. |
| `frontend/README.md` | Vite starter/template readme; FITGUIDE full product documentation illa. |
| `frontend/package.json` | Vite/React scripts and frontend packages. |
| `frontend/package-lock.json` | Frontend npm dependency lock. |
| `frontend/.gitignore` | Frontend local/build ignore rules. |
| `frontend/.oxlintrc.json` | Oxlint plugins/rules; React hooks rule error-aa configure pannirukku. |
| `setup-database.bat` | Windows helper: `backend` folder-ku poi npm install + DB setup script run pannum. Repository root-la irundhu run seyyanum. |

## 9. Legacy folders — active app illa

`gym/` path repository-la gitlink/submodule entry-aa irukku; indha checkout-la andha nested project source files illa. Adhai active app-oda source-nu confuse panna vendam.

`react/src/components/Coaches.jsx` file indha checkout-la empty (0 bytes); `react/public/videos/`-la 6 older workout videos irukku. Root `package.json` Vite frontend-ai `frontend/` folder moolama run pannudhu; `App.jsx` indha `react/` folder-ai import pannala. Adhanala idhu current running app flow-kku illaadha legacy/older files-aa treat pannunga.

## 10. Current implementation-la mukkiyama gavanikka vendiyavai

Indha notes code-ai describe pannudhu; missing feature irukku-nu solli silent-aa design intention assume pannala:

1. **Authentication implementation demo-level.** Member password plain text-aa `users.password`-la store/compare aagudhu; `password.js` empty/unused. Admin login frontend hardcoded credentials check pannudhu; backend login helper call aagala. Production-la password hashing + real session/JWT + protected admin routes thevai.
2. **Admin API routes authorization middleware use pannala.** Browser-la admin UI login panninaalum backend requests-ku token attach/verify aagura flow `api.js`-la illai. Login state/token mattum UI gate; API security boundary illa.
3. **Payment simulated.** `handlePay()` direct-aa activate endpoint call pannum; backend gateway/webhook/verified charge check illama payment `success` + membership `active` create pannum.
4. **Workout/diet management screens DB-oda wired illai.** Backend CRUD + `api.js` methods irundhaalum `AdminWorkouts.jsx` localStorage, `AdminDiet.jsx` React state use pannudhu. Admin edit pannina values member page/database-kku automatically pogadhu.
5. **Member workout/diet pages mostly static.** Member portal workout schedule `MemberDashboard.jsx` data; diet `frontend/src/data/dietData.js`; `workouts`/`diet_plans` API fetch use pannala.
6. **Member payment/receipt UI DB payment history display pannala.** Frontend receipt/history sample/calculated values create pannudhu; `MembershipPayments.jsx`-um local calculation + browser print use pannum. Backend `GET /auth/user/:id` payments return panninaalum active view indha rows-ai actual history-aa bind pannala.
7. **Public membership pricing CTA.** `Membership.jsx` card button alert mattum; signup navigation Navbar JOIN NOW moolama.
8. **Fallback data irukku.** `AdminOverview` stats route DB error-na hardcoded numbers JSON return pannum; workout categories endpoint DB error-na fallback categories; sila UI components localStorage fallback seyyum. App response-ai paakkumbodhu live DB data-aa, demo/fallback data-aa nu purinjukkanum.
9. **Public static assets path.** Vite `public/` content `/` base-la serve aagum. `MemberDashboard.jsx` workout image values `public/images/...` nu iruppadhala current `/images/...` assets-kku path mismatch aagalaam.
10. **Database setup rerun behavior.** Existing schema/table definition alter/migrate pannadhu; `CREATE TABLE IF NOT EXISTS` existing table columns-ai modify pannaadhu. Schema maathinaal migration/manual DB update venum.

## 11. End-to-end example — contact enquiry

```text
Contact.jsx handleSubmit()
  → api.submitContact(formData)
  → fetch("http://localhost:5001/api/contact", { method: "POST", ... })
  → server.js express.json() + /api/contact router
  → routes/contact.js router.post("/")
  → db.query("INSERT INTO contact_inquiries ...", values)
  → MySQL row insert
  → JSON { message, inquiryId }
  → Contact.jsx success state / admin GET /api/admin/inquiries
```

Indha maadhiri signup-ku `auth.js`, fitness profile-ku `fitness.js`, public plan listing-ku `plans.js`, admin data-ku `admin.js` route use aagum.
