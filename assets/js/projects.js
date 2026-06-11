/**
 * PROJECT DATA
 *
 * To add a project, copy one entry and fill in the fields.
 *
 * Fields:
 *   id          — unique slug, used in the URL: project.php?id=THIS
 *   title       — full project title
 *   category    — displayed as a small label (e.g. "Key Set Concept")
 *   type        — Film / Television / Videogame / Preproduction
 *   year        — e.g. "2024"
 *   description — optional longer text (can be empty string "")
 *   cover       — path or URL to cover image
 *   gallery     — array of image paths/URLs shown in the detail page
 *   artstation  — direct URL to the ArtStation project page (or "" if none)
 *   featured    — true = shown in homepage "Selected Work" section
 *   private     — true = only shown in the password-protected portfolio
 *   tags        — array of lowercase strings for work-page filtering
 */

window.PROJECTS = [
  {
    id: 'project-01',
    title: 'Project Title — Replace Me',
    category: 'Environment Concept',
    type: 'Film',
    year: '2024',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: 'https://cagolpaolo.artstation.com',
    featured: true,
    private: false,
    tags: ['film', 'environment'],
  },
  {
    id: 'project-02',
    title: 'Another Project — Replace Me',
    category: 'Production Design',
    type: 'Television',
    year: '2023',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: 'https://cagolpaolo.artstation.com',
    featured: true,
    private: false,
    tags: ['television', 'production-design'],
  },
  {
    id: 'project-03',
    title: 'Third Project — Replace Me',
    category: 'Key Set Concept',
    type: 'Film',
    year: '2023',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: 'https://cagolpaolo.artstation.com',
    featured: true,
    private: false,
    tags: ['film', 'concept'],
  },
  {
    id: 'project-04',
    title: 'Vehicle Design Project',
    category: 'Vehicle Concept',
    type: 'Videogame',
    year: '2022',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: 'https://cagolpaolo.artstation.com',
    featured: false,
    private: false,
    tags: ['videogame', 'vehicle'],
  },
  {
    id: 'project-05',
    title: 'Preproduction Work',
    category: 'Visual Development',
    type: 'Preproduction',
    year: '2022',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: '',
    featured: false,
    private: false,
    tags: ['preproduction', 'visual-development'],
  },
  {
    id: 'project-06',
    title: 'Character Environment — Replace Me',
    category: 'Character Environment',
    type: 'Film',
    year: '2021',
    description: '',
    cover: 'assets/images/placeholder.svg',
    gallery: [
      'assets/images/placeholder.svg',
    ],
    artstation: '',
    featured: false,
    private: false,
    tags: ['film', 'character', 'environment'],
  },
];

// PRIVATE PROJECTS — only shown in the password-protected section
// This data is kept here as a convenience; actual access control is server-side (private.php).
// Do NOT put truly confidential asset descriptions in a public JS file.
// For fully private content, use the PHP data file: data/private-projects.php
window.PRIVATE_PROJECTS = [];
