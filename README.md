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

## Roles

| Role | Can do |
|---|---|
| Public health officer | Record visits and add institutions in their sub-county; see their entries and follow-ups |
| Sub-county PHO | Everything an officer can, plus approve or return entries in their sub-county |
| County office | See every sub-county, open any one of them, and see all reports |
| Staff manager (tick box) | Approve requests and change anyone's role or sub-county |

Only approved staff can read or change data; this is enforced by `firestore.rules` on Google's servers, not only in the page.

## Limits and costs

- The free Spark plan allows about 50,000 document reads and 20,000 writes per day and 1 GB of storage. Each person opening the site reads the data once, then only changes. A county pilot normally stays within this. If the county grows beyond it, switch to the pay-as-you-go Blaze plan and set a budget alert.
- Attached report files are read in the browser to include their text in the analysis. The files themselves are not stored; only their text and file name are kept.

## Before county-wide use

- Get the department's and county ICT's agreement, including on the Kenya Data Protection Act, 2019. The system stores officer names and emails and inspection findings, and no patient details.
- Replace the draft checklist items with the official inspection tools.
- Keep a second person with access to the Firebase project and the GitHub repository.
