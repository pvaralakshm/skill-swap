# SkillSwap

A responsive student skill-sharing website built with React and Vite. Students can browse and filter skills, then share what they can teach and what they would like to learn. Submitted profiles are saved in the current browser using LocalStorage.

## Get started

Install [Node.js](https://nodejs.org/) (version 20.19+ or 22.12+) and then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

Vite writes production files to `dist/`. Upload the contents of that folder to a static web host. The source can be pushed to GitHub by creating a repository there and following its instructions for connecting an existing local project.

## What is included

- Responsive navigation with a mobile menu
- Skill cards with name, category, description, and mentor
- Free learning-resource link for every skill card
- Search by skill name and filter by category, including an empty state
- Skills submitted through the form appear in Explore skills and are saved in the current browser
- Required name, email, teaching-skill, and learning-skill fields, plus optional learning format and availability
- Browser validation and a success or storage-error message
- Student profiles saved under `skillswap-students` in LocalStorage

## Project layout

```text
src/
  components/   Reusable page sections and skill cards
  data/         Starter skills
  App.jsx       Search, filtering, and saved-profile state
  App.css       Component and responsive styles
  index.css     Global styles
  main.jsx      React entry point
```

Profile data is stored only in the visitor's browser; it is not sent to a server and cannot be shared between devices.
