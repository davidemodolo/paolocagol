/**
 * PROJECT DATA
 *
 * To add a project, copy one entry and fill in the fields.
 *
 * Fields:
 *   id          - unique slug, used in the URL: project.php?id=THIS
 *   title       - full project title
 *   category    - displayed as a small label (e.g. "Key Set Concept")
 *   type        - Film / Television / Videogame / Preproduction
 *   year        - e.g. "2024"
 *   description - optional longer text (can be empty string "")
 *   cover       - path or URL to cover image
 *   gallery     - array of image paths/URLs shown in the detail page
 *   artstation  - direct URL to the ArtStation project page (or "" if none)
 *   featured    - true = shown in homepage "Selected Work" section
 *   private     - true = only shown in the password-protected portfolio
 *   tags        - array of lowercase strings for work-page filtering
 */

window.PROJECTS = [
  {
    id: 'project-01',
    title: 'Sekhmet Fighter',
    category: 'Hardsurface vehicle design',
    type: 'Film',
    year: '2025',
    description: '',
    // 1-indexed positions into [cover, ...gallery] - the exact order to cycle
    // through when this card is hovered on the homepage.
    homeSlides: [1, 9, 8, 17],
    cover: 'assets/images/projects/1/_____KeyFrame_Hangar.png',
    gallery: [
      'assets/images/projects/1/BlockoutSketches.png',
      'assets/images/projects/1/CockpitDesignExploration.png',
      'assets/images/projects/1/CockpitDesignExploration2.png',
      'assets/images/projects/1/CockpitDesignExploration3.png',
      'assets/images/projects/1/DesignEarlyLighting.png',
      'assets/images/projects/1/DesignShowcase1.png',
      'assets/images/projects/1/DesignShowcase2.png',
      'assets/images/projects/1/Design_Final_Iteration.png',
      'assets/images/projects/1/ExplorationPhotography_1.png',
      'assets/images/projects/1/ExplorationPhotography_2.png',
      'assets/images/projects/1/ExplorationV12AB.png',
      'assets/images/projects/1/ExplorationV1Early.png',
      'assets/images/projects/1/ExplorationV2Early.png',
      'assets/images/projects/1/KeyFrame_Earth.png',
      'assets/images/projects/1/KeyFrame_Fog.png',
      'assets/images/projects/1/KeyFrame_Hangar2.png',
      'assets/images/projects/1/KeyFrame_Parked.png',
      'assets/images/projects/1/KeyFrame_PlanetSurf.png',
      'assets/videos/projects/1/FinalShipAnimation.mp4',
      'assets/videos/projects/1/AnimationLandGearVar.mp4',
      'assets/videos/projects/1/SpaceshipTurntable.mp4',
      'assets/videos/projects/1/AnimationFighterVariation.mp4',
      'assets/videos/projects/1/CockpitAnimation.mp4',
      'assets/videos/projects/1/AnimationCockpitVar.mp4',
    ],
    artstation: 'https://www.artstation.com/cagolpaolo',
    featured: true,
    private: false,
    tags: ['keyframe', 'vehicle'],
  },
  {
    id: 'project-02',
    title: 'The Fallenwood Inn',
    category: 'Environment Design',
    type: 'Television',
    year: '2026',
    description: '',
    homeSlides: [7, 10, 2, 16],
    cover: 'assets/images/projects/2/____ShotMainHall1.jpg',
    gallery: [
      'assets/images/projects/2/BarCounterCallout.jpg',
      'assets/images/projects/2/Brewery.jpg',
      'assets/images/projects/2/BreweryCallout.jpg',
      'assets/images/projects/2/InnLayoutFloorPlan.jpg',
      'assets/images/projects/2/InnLayoutFloorPlan2.jpg',
      'assets/images/projects/2/KTHLayout.jpg',
      'assets/images/projects/2/KidRunning.jpg',
      'assets/images/projects/2/KitchenChopping.jpg',
      'assets/images/projects/2/KitchenPatio.jpg',
      'assets/images/projects/2/KitchenPeople.jpg',
      'assets/images/projects/2/MHLayout.jpg',
      'assets/images/projects/2/MHPatio.jpg',
      'assets/images/projects/2/MainDoorCallout.jpg',
      'assets/images/projects/2/MainHallPeople.jpg',
      'assets/images/projects/2/OtherDoorCallout.jpg',
      'assets/images/projects/2/PNTLayout.jpg',
      'assets/images/projects/2/PTLayout.jpg',
      'assets/images/projects/2/PeopleChatting.jpg',
      'assets/images/projects/2/RM1Layout.jpg',
      'assets/images/projects/2/RM2-3Layout.jpg',
      'assets/images/projects/2/ReliefCallout.jpg',
      'assets/images/projects/2/ReliefPatio.jpg',
      'assets/images/projects/2/Rooms.jpg',
      'assets/images/projects/2/ShotKitchen1.jpg',
      'assets/images/projects/2/ShotKitchen2.jpg',
      'assets/images/projects/2/ShotKitchen3.jpg',
      'assets/images/projects/2/ShotMainHall2.jpg',
      'assets/images/projects/2/ShotPantry1.jpg',
      'assets/images/projects/2/ShotPantry2.jpg',
      'assets/images/projects/2/ShotPatio1.jpg',
      'assets/images/projects/2/ShotPatio2.jpg',
      'assets/images/projects/2/ShotRoom1-1.jpg',
      'assets/images/projects/2/ShotRoom1-2.jpg',
      'assets/images/projects/2/ShotRoom2-1.jpg',
      'assets/images/projects/2/ShotRoom2-2.jpg',
      'assets/images/projects/2/ShotRoom3-1.jpg',
      'assets/images/projects/2/ShotRoom3-2.jpg',
      'assets/videos/projects/2/FallenwoodInn_EnvShowcase_Video.mp4',
      'assets/videos/projects/2/Cinematic_Conceptual_Showcase.mp4',
    ],
    artstation: 'https://www.artstation.com/cagolpaolo',
    featured: true,
    private: false,
    tags: ['keyframe', 'environment'],
  },
  {
    id: 'project-03',
    title: "June's Journey",
    category: 'Environment Design',
    type: 'Film',
    year: '2023-2025',
    description: '',
    homeSlides: [1, 6, 4],
    cover: 'assets/images/projects/3/____paolo-cagol-jj-colorconcept-post-1.jpg',
    gallery: [
      'assets/images/projects/3/paolo-cagol-jj-colorconcept-post-2.jpg',
      'assets/images/projects/3/paolo-cagol-jj-colorconcept-post-3.jpg',
      'assets/images/projects/3/paolo-cagol-jj-colorconcept-post-4.jpg',
      'assets/images/projects/3/paolo-cagol-jj-colorconcept-post-5.jpg',
      'assets/images/projects/3/paolo-cagol-jj-thumbnails.jpg',
    ],
    artstation: 'https://www.artstation.com/cagolpaolo',
    featured: true,
    private: false,
    tags: ['keyframe', 'environment', 'junes-journey'],
  },
  {
    id: 'project-04',
    title: 'Specter',
    category: 'Vehicle design',
    type: 'Videogame',
    year: '2026',
    description: '',
    cover: 'assets/images/projects/4/____MoodShot2.jpg',
    gallery: [
      'assets/images/projects/4/Front1.jpg',
      'assets/images/projects/4/Front2.jpg',
      'assets/images/projects/4/Front3.jpg',
      'assets/images/projects/4/MoodShot1.jpg',
      'assets/images/projects/4/MoodShot3.jpg',
      'assets/images/projects/4/MoodShot4.jpg',
      'assets/images/projects/4/ShowcaseBreakdown.jpg',
      'assets/images/projects/4/ShowcaseLookDev.jpg',
      'assets/images/projects/4/ShowcaseOrto.jpg',
      'assets/images/projects/4/ShowcaseSketches.jpg',
      'assets/images/projects/4/Side_1.jpg',
      'assets/images/projects/4/Side_2.jpg',
      'assets/images/projects/4/Side_3.jpg',
      'assets/videos/projects/4/QuarterFinal.mp4',
      'assets/videos/projects/4/FrontalFinal.mp4',
      'assets/videos/projects/4/HUD_noBG.mp4',
    ],
    artstation: 'https://www.artstation.com/cagolpaolo',
    featured: false,
    private: false,
    tags: ['keyframe', 'vehicle', 'hud'],
  },
  {
    id: 'project-05',
    title: 'KE-3 Cargo Ship',
    category: 'Hardsurface vehicle design',
    type: 'Preproduction',
    year: '2025',
    description: '',
    cover: 'assets/images/projects/5/___ShipFront_4K.png',
    gallery: [
      'assets/images/projects/5/ShipBack_4K.png',
      'assets/images/projects/5/ShipBlockout1.png',
      'assets/images/projects/5/ShipBlockout2.png',
      'assets/images/projects/5/ShipBlockout3.png',
      'assets/images/projects/5/ShipBottom_4K.png',
      'assets/images/projects/5/ShipBreakdown.png',
      'assets/images/projects/5/ShipBreakdown2.png',
      'assets/images/projects/5/ShipKeyFrame.png',
      'assets/images/projects/5/ShipLightLayout.png',
      'assets/images/projects/5/ShipOrto_4K.png',
      'assets/videos/projects/5/ShipTurnaround.mp4',
      'assets/videos/projects/5/ShipLandingAnimation.mp4',
    ],
    artstation: '',
    featured: false,
    private: false,
    tags: ['keyframe', 'vehicle'],
  },
];

// PRIVATE PROJECTS - only shown in the password-protected section
// This data is kept here as a convenience; actual access control is server-side (private.php).
// Do NOT put truly confidential asset descriptions in a public JS file.
// For fully private content, use the PHP data file: data/private-projects.php
window.PRIVATE_PROJECTS = [];
