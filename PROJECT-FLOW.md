# FITGUIDE Project Flow

Indha document project review-la FITGUIDE eppadi work aagudhu-nu step-by-step explain panna use pannalaam.

## 1. Project oda main purpose

FITGUIDE oru gym management system. Idhula members account create pannalaam, membership plan select panni demo payment complete pannalaam, thangaloda fitness goal-ku match aana workout/diet details paakalaam. Admin members, memberships, payments, workout/diet plans, matrum customer enquiries manage pannalaam.

## 2. High-level flow

```text
Member / Visitor
      |
      +--> Public website --> Contact enquiry --> MySQL --> Admin enquiries
      |
      +--> Sign up --> Account saved (Pending) --> Plan select
                                  |                    |
                                  +--> Admin sees      v
                                        Pending    Demo payment
                                                      |
                                           Membership + payment saved
                                                      |
                                           Fitness goal & diet onboarding
                                                      |
                                           Member dashboard
                                         /       |        \
                                    Workouts   Diet plan   Membership

Admin --> Admin sign in --> Admin dashboard --> Manage members, plans,
                                                workouts, diet plans,
                                                payments, enquiries
```

## 3. Member signup flow

1. Visitor public website-la irundhu **Create Account / Sign Up** select pannuvaar.
2. Name, email, phone, password details fill panni membership rules accept pannuvaar.
3. **Account create aana udane**, frontend backend-oda `/api/auth/register` endpoint-ku details anuppum.
4. Backend MySQL `users` table-la account save pannum. Indha stage-la membership innum activate aagala; account Admin side-la **Pending**-nu theriyum.
5. Member oru plan select pannuvaar: Monthly, Quarterly, Half-Yearly, illa Annual.
6. Payment method select pannitu **demo payment** submit pannuvaar. Idhu actual payment illa; payment result simulate pannappadudhu.
7. Frontend `/api/auth/membership` endpoint call pannum. Backend membership-um payment record-um MySQL-la save pannum; app-la membership active aagum. Admin side status **Active**-nu maarum.
8. Payment success apram member fitness goal-um dietary preference-um select pannuvaar.
9. Onboarding details `/api/fitness/onboarding` moolama save aagi member dashboard open aagum.

**Review-la highlight panna vendiyadhu:** Account registration-um membership activation-um rendu separate stages. Adhanaala payment-ku munnaadiye admin-ku pudhu account Pending-aa theriyum.

## 4. Member login & dashboard flow

1. Member email/phone-um password-um use panni login pannuvaar.
2. Frontend `/api/auth/login` call panni backend database-la account verify pannum.
3. Login successful aana member dashboard-ku pogum.
4. Dashboard-la member:
   - **Dashboard:** account/membership overview paakalaam.
   - **My Workouts:** fitness goal/category-ku related workout details paakalaam.
   - **My Diet Plan:** goal-um dietary preference-um base panni diet details paakalaam.
   - **Membership & Payments:** membership status-um payment history-um paakalaam.
5. Fitness goal/diet details backend-la fitness profile-aa store aagum; sila UI/session preferences browser `localStorage`-layum maintain aagum.

## 5. Admin flow

1. Admin admin portal-la sign in pannuvaar. Admin portal dev server default-aa `http://localhost:5174`-la run aagum.
2. Admin dashboard backend-oda `/api/admin/...` endpoints use panni MySQL data load pannum.
3. Admin portal-la:
   - **Dashboard:** member, membership, payment summary paakalaam.
   - **Member Management:** pudhu Pending members-um active members-um paathu manage pannalaam.
   - **Membership & Payments:** payment history/status manage pannalaam.
   - **Workout Management:** workout categories/exercises manage pannalaam.
   - **Diet Plan Management:** diet plan entries manage pannalaam.
   - **Enquiries:** public contact form-la vandha messages paakalaam.
4. Admin changes corresponding backend API moolama MySQL-la update aagum.

## 6. Contact enquiry flow

1. Visitor public website contact form submit pannuvaar.
2. Frontend `/api/contact` endpoint-ku enquiry details anuppum.
3. Backend details-ai `contact_inquiries` table-la save pannum.
4. Admin portal enquiries section-la message paathu manage pannuvaar.

Contact enquiry-um member registration-um thanithani flows. Contact message submit panninadhu member account create aayiduchu-nu artham illa.

## 7. System components & data flow

```text
React + Vite frontend (member/admin UI)
                |
                | HTTP API requests
                v
Node.js + Express backend
                |
                | mysql2 queries
                v
MySQL database (gym_db)
```

- **Frontend:** `frontend/` — public website, signup/login, member dashboard, admin portal.
- **Backend:** `backend/` — Express server, authentication, fitness, plans, contact, admin APIs.
- **Database:** MySQL — users, plans, memberships, payments, fitness profiles, workouts, diet plans, enquiries.

## 8. Local-la run panna

`gym/` project root-la terminal open pannitu:

1. XAMPP-la **MySQL** start pannunga.
2. Backend `.env`-la MySQL settings correct-aa irukkaa check pannunga.
3. Database first-time setup:

   ```bash
   npm run db:setup
   ```

4. Backend start pannunga:

   ```bash
   npm run backend:dev
   ```

   Backend default-aa `http://localhost:5001`-la run aagum.

5. Member frontend-ku innoru terminal-la:

   ```bash
   npm run dev
   ```

6. Admin frontend-ku separate terminal-la:

   ```bash
   npm run admin
   ```

   Member frontend default-aa `http://localhost:5173`; admin frontend `http://localhost:5174`.

## 9. Demo-vin mukkiya kurippu

Signup flow-la kaattura payment **demo/simulated payment** mattum. Real payment provider connect pannappadavillai. Demo action submit aana backend payment record create panni membership-ai active pannum.
