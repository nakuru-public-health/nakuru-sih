# Nakuru School and Institutional Health Tracker

A website for Nakuru County Department of Public Health. Public health officers record visits to schools, colleges, children's homes, prisons and police cells, and hospitals and health facilities. Sub-county PHOs approve the entries, and the system builds weekly, monthly and quarterly reports by sub-county and ward.

- **Website hosting:** GitHub Pages (free)
- **Database and sign-in:** Firebase (Google), free Spark plan to start
- **Works offline:** visits saved without network are sent when the network returns

## Files

| File | What it is |
|---|---|
| `index.html` | The whole application |
| `firebase-config.js` | Your Firebase project settings and the first staff managers' emails (you fill this in) |
| `firestore.rules` | Who may read and change which data (you paste this into Firebase) |
| `manifest.json` | Lets officers add the site to their phone's home screen |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Setup (about 30 minutes, once)

### 1. Create the Firebase project
1. Go to <https://console.firebase.google.com> and sign in with the county's Google account.
2. **Add project**, name it for example `nakuru-sih`. Google Analytics is not needed.
3. **Build > Authentication > Get started.** Under **Sign-in method**, enable **Google** and **Email/Password**.
4. **Build > Firestore Database > Create database.** Choose a location close to Kenya (for example `europe-west` or the nearest one offered) and start in **production mode**.
5. **Firestore Database > Rules:** delete what is there, paste the contents of `firestore.rules`, change `your.email@example.com` to your own email, and click **Publish**.
6. **Project settings (gear icon) > General > Your apps > Web (`</>`).** Register an app (no hosting needed). Copy the `firebaseConfig` values.

### 2. Fill in `firebase-config.js`
Paste the values into `window.firebaseConfig`, and put your email (the same one as in the rules) in `window.ADMIN_EMAILS`.

### 3. Put the site on GitHub
1. Create a GitHub account if you don't have one, then **New repository**, for example `nakuru-sih`. It can be public: the code holds no data and no secrets.
2. **Add file > Upload files**, and upload all the files in this folder (including `.nojekyll`). Commit.
3. **Settings > Pages.** Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute the site is at `https://YOUR-USERNAME.github.io/nakuru-sih/`.

### 4. Allow the website address in Firebase
**Firebase > Authentication > Settings > Authorized domains > Add domain:** `YOUR-USERNAME.github.io`. Without this, Google sign-in shows an "unauthorized domain" error.

### 5. Start using it
1. Open the site and sign in with the email you put in `ADMIN_EMAILS`. You are the first staff manager (county office).
2. Send the link to officers and sub-county PHOs. Each one signs in (Google, or email and password), chooses their sub-county and role, and sends a request.
3. Approve requests on the **Staff** page. Tick **Can manage staff** for anyone else in the county office who should approve people.
4. On phones, officers open the link and use **Add to Home screen**. It opens on the Officer view.

### 9. Switch on the expert review (AI)
The expert review reads the checklist, the typed report and the attached file (PDF, Word, text, or a photo or scan of a handwritten report) and writes a review like a senior public health officer would. It uses Google's Gemini model through **Firebase AI Logic**.
1. In the Firebase console, open **AI Services > AI Logic** (or search "AI Logic") and click **Get started**.
2. Choose the **Gemini Developer API** and follow the steps to enable it.
3. If the setup turns on **App Check** for AI Logic, either:
   - open **App Check > APIs > Firebase AI Logic** and choose **Unenforce** (simplest for a pilot), or
   - create a reCAPTCHA Enterprise key for your site address and put it in `appCheckSiteKey` in `firebase-config.js` (better protection against misuse).
4. Open the website, record a test inspection and click **Analyse**. The expert review appears under the quick check.

**Privacy:** on the free (Spark) plan, Google may use what is sent to the AI to improve its products, and people at Google may read it. Officers should not write the names of children or patients in reports. Before county-wide use, link a Cloud Billing account (the Blaze plan, with a budget alert): Google then does not use the reports to improve its products. Get the county's approval under the Data Protection Act, 2019 either way.

If the model named in `firebase-config.js` is retired, change `model` to a current Gemini Flash model name from the Firebase AI Logic documentation.

## Register and School data

When a school or institution is registered, the officer enters:
- its type and name
- its ward
- its ownership: Public (GoK), Private, Faith-based, or Community or NGO
- its levels offered (schools only)
- whether it is boarding
- its numbers (male and female)
- the name and phone number of the head of the institution (required)

Older entries can be completed with **Edit** on the Register page, or with **Fill in** on the School data page.

The **School data** page gives totals for the county or a sub-county:
- by sub-county or ward
- by ownership
- by school level
- by type of institution
- boarding or day
- enrolment

It also lists the entries that are missing information. It can be downloaded as a summary, or as the full list with heads' contacts, both in Excel format.

## Analysis for decisions

The **Analysis for decisions** page puts all officers' checklists and reports together for the chosen period, area and type of institution:

1. **Act first**: institutions ranked by risk, score, overdue follow-ups, repeated failure, disease cases and number of people, each with a recommended action.
2. **Biggest problems**: how many institutions have each problem, and how many people are in them.
3. **Key gaps**: toilets needed against the standard of 1 per 25 girls and 1 per 30 boys, handwashing with soap, water, menstrual hygiene, food handlers, and possible disease cases.
4. **Resources needed**, as stated in officers' reports.
5. **Where to focus**: sub-counties or wards needing support.
6. **Trend over 6 months.**
7. **Not inspected in the last 6 months.**
8. **Quality of officers' reporting.**

**Write decision brief** turns the analysis into a list of decisions: what, why, where, who, by when, and the resources needed.

The facts (learner numbers, toilets, water, needs) are read from each report by the expert review. For reports saved before this page existed, click **Read … reports not yet analysed**. It reads up to 25 at a time, using one AI request per report.

The toilet standard can be changed in `firebase-config.js` (`standards`).

## Roles

| Role | Can do |
|---|---|
| Public health officer | Record visits and add institutions in their sub-county; see their entries and follow-ups |
| Sub-county PHO | Everything an officer can, plus approve or return entries in their sub-county |
| County school health coordinator | See every sub-county, every officer's report, attached files and expert reviews; approve entries |
| County office | See every sub-county, open any one of them, and see all reports |
| Staff manager (tick box) | Approve requests and change anyone's role or sub-county |

Only approved staff can read or change data; this is enforced by `firestore.rules` on Google's servers, not only in the page.

## Limits and costs

- The free Spark plan allows about 50,000 document reads and 20,000 writes per day and 1 GB of storage. Each person opening the site reads the data once, then only changes. A county pilot normally stays within this. If the county grows beyond it, switch to the pay-as-you-go Blaze plan and set a budget alert.
- Attached report files (up to 25 MB each, set by `maxFileMB`; large photos are shrunk) are stored in the database so the coordinator can open and download them. The free plan's 1 GB holds roughly 200 to 300 reports of 3 to 5 MB, or many more small ones. For years of reports, move to the Blaze plan (storage then costs a few cents per GB per month) and watch the usage page.
- Files up to about 10 MB are sent whole to the AI, so it sees photos, tables and handwriting. For larger files, the text is extracted and sent instead; a large scan with no text is flagged for a person to read.
- The AI free tier has a daily limit. If it is reached, the review says so and can be run again later from Officer reports.

## Before county-wide use

- Get the department's and county ICT's agreement, including on the Kenya Data Protection Act, 2019. The system stores officer names and emails and inspection findings, and no patient details.
- Replace the draft checklist items with the official inspection tools.
- Keep a second person with access to the Firebase project and the GitHub repository.
