# ScholarSathi 🎓

> **AI-inspired scholarship discovery for Indian students**

ScholarSathi is a responsive React web app that helps students discover scholarship opportunities based on their age, family income, academic performance, field of study, gender, and first-generation college student status.

Instead of browsing dozens of scholarship pages manually, students can enter their profile once and receive a ranked list of relevant opportunities with match scores, eligibility requirements, award amounts, and official application links.

## ✨ Features

- **Personalized scholarship matching** using profile-based eligibility scoring
- **15 scholarship opportunities** from government, foundation, and corporate programs
- **Academic score support** for both percentage and 10-point CGPA
- **Income-based filtering and scoring** in Indian rupees
- **Age eligibility matching** for every scholarship
- **Field-of-study matching** for Engineering, Computer Science, Medicine, Business, Literature, Physics, Mathematics, and more
- **Additional profile signals** for first-generation students and female applicants
- **Ranked recommendations** with percentage-based match scores
- **Scholarship details** including award amount, description, requirements, and age range
- **Direct official application links** that open in a new tab
- **Responsive layout** for mobile, tablet, and desktop screens
- **Modern visual design** with orange/amber gradients, glassmorphism cards, and animated background elements
- **Accessible icons and familiar UI patterns** powered by Lucide React
- **Reset search flow** to quickly start a new profile search

## 🧠 How Matching Works

ScholarSathi currently uses a transparent, frontend-based scoring system rather than a machine-learning model. Each scholarship is scored out of 100 using:

| Matching factor | Maximum contribution |
| --- | ---: |
| Age eligibility | 15 points |
| Academic performance | 25 points |
| Family income eligibility | 30 points |
| Field of study | 20 points |
| First-generation student signal | 10 bonus points for selected schemes |
| Female-student signal | 5 bonus points for selected schemes |

Percentage scores are converted into an approximate 4.0-scale value, while CGPA is normalized from a 10-point scale. Results are sorted from the highest match score to the lowest.

> **Important:** Match scores are recommendations for discovery only. Always verify the latest eligibility criteria, deadlines, documents, and application status on the official scholarship website before applying.

## 🛠️ Tech Stack

| Category | Technology |
| --- | --- |
| Frontend | React 19 |
| Build tool | Vite 7 |
| Styling | Tailwind CSS 3 |
| Icons | Lucide React |
| Language | JavaScript (ES Modules) |
| Code quality | ESLint |
| Data source | Local in-app scholarship dataset |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer

### Installation

```bash
git clone https://github.com/Mohitmourya22/ScholarSathi.git
cd ScholarSathi
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

### Create a production build

```bash
npm run build
npm run preview
```

## 📜 Available Scripts

```bash
npm run dev       # Start the development server
npm run build     # Build the app for production
npm run preview   # Preview the production build
npm run lint      # Run ESLint checks
```

## 🧭 How to Use

1. Enter your name, age, and annual family income.
2. Select your academic score type: percentage or CGPA.
3. Add your academic score and field of study.
4. Optionally select gender and first-generation student status.
5. Click **Find Scholarships**.
6. Review ranked matches, award amounts, requirements, and match percentages.
7. Use **Apply Now** to open the scholarship's official application page.
8. Use **Reset Search** to start over with another profile.

## 🗂️ Project Structure

```text
ScholarSathi/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/           # Static project assets
│   ├── App.jsx           # Main app, scholarship dataset, matching logic, and UI
│   ├── App.css           # Global component styles
│   ├── index.css         # Tailwind directives and base styles
│   └── main.jsx          # React entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 📚 Included Scholarships

The current local dataset includes examples such as:

- Central Sector Scholarship Scheme
- National Means cum Merit Scholarship
- AICTE Pragati Scholarship for Girls
- Post Matric Scholarship SC/ST
- INSPIRE Scholarship (SHE)
- Pre-Matric Scholarship for Minorities
- Tata Trusts Scholarship
- ONGC Scholarship
- Reliance Foundation Scholarships
- Sitaram Jindal Foundation Scholarship
- Kishore Vaigyanik Protsahan Yojana (KVPY)
- Vidyasaarathi Scholarship
- Dr. Ambedkar Central Sector Scheme
- LIC Golden Jubilee Scholarship
- Begum Hazrat Mahal Scholarship

Scholarship information and application links should be reviewed regularly because programs, deadlines, and eligibility rules can change.

## ⚠️ Current Limitations

- Scholarship data is hardcoded in `src/App.jsx`.
- Matching is rule-based and is not connected to a live AI or recommendation API.
- There is no backend, database, account system, or saved-search feature.
- Form validation currently prevents incomplete searches but does not show a detailed inline error message.
- Scholarship availability, deadlines, and eligibility are not fetched automatically.
- Some historical scholarship links may need verification or replacement with their current official pages.

## 🛣️ Roadmap

- [ ] Move scholarship records to a maintainable JSON/API data source
- [ ] Add official deadlines, document checklists, application status, and state eligibility
- [ ] Add stronger inline form validation and helpful error messages
- [ ] Add filters for award amount, education level, category, and deadline
- [ ] Add search, bookmarking, and compare features
- [ ] Add student accounts and saved recommendations
- [ ] Add an admin workflow for updating scholarship records
- [ ] Add automated tests for score calculation and form behavior
- [ ] Add CI/CD and production deployment

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feat/your-feature
   ```
3. Install dependencies and make your changes.
4. Run checks before opening a pull request:
   ```bash
   npm run lint
   npm run build
   ```
5. Open a pull request with a clear description and screenshots for UI changes.

## 🔐 Responsible Use

ScholarSathi is an educational discovery tool and does not guarantee eligibility, selection, funding, or application approval. Students should confirm every detail through the official scholarship provider before sharing personal information or submitting an application.

## 📄 License

No license has been specified yet. Add a `LICENSE` file before distributing or reusing this project publicly.

---

Made with React and the goal of making scholarship discovery simpler for every student. 🇮🇳
