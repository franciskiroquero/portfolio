/* ============ EDIT YOUR CONTENT HERE ============ */

/* PHOTOS (visitors can only view them). Put image files in the "images" folder and list them here.
   home   = main page photo (full body works best, tall photo ~2:3)
   bio    = small portrait on the Personal Information page
   f1-f4  = family cards (Father, Mother, Me, Brother)
   s1-s4  = school logos (Elementary, Junior High, Senior High, College) */
const PHOTOS = {
  home: "images/home.jpg",
  bio:  "images/portrait.jpg",
  s1: "images/uic-logo.png",     /* Elementary */
  s2: "images/ucnhs-logo.png",   /* Junior High */
  s3: "images/ice-logo.webp",    /* Senior High */
  s4: "images/uc-logo.png"       /* College */
};

const SCHOOLS = [
  { level: "Elementary",  short: "UICS",  name: "Urdaneta I Central School",                    years: "2014 - 2020", note: "With Honors · Average 91",
    honors: ["With Honors", "Grade 6 average: 91"], blurb: "Grades 1 to 6 · Urdaneta City, Pangasinan" },
  { level: "Junior High", short: "UCNHS", name: "Urdaneta City National High School",           years: "2020 - 2024", note: "With Honors · DSPC Champion",
    honors: ["With Honors", "DSPC Champion", "Photojournalist"], blurb: "Grades 7 to 10 · Urdaneta City, Pangasinan" },
  { level: "Senior High", short: "ICE",   name: "International Colleges for Excellence, Inc.", years: "2024 - 2026", note: "High Honors · Average 97",
    honors: ["High Honors", "Average 97", "STEM"], blurb: "Academic Track, STEM · Urdaneta City, Pangasinan" },
  { level: "College",     short: "UC",    name: "University of the Cordilleras",                years: "2026 - Present", note: "BS Information Technology · In progress",
    honors: ["In progress"], blurb: "BS Information Technology · Baguio City" }
];

/* Achievements. school: 0 Elementary, 1 Junior High, 2 Senior High, 3 College.
   mini: true = small card (photo on top).  group: a small heading shown above a set of cards.
   photos: pictures (a photo with video: "videos/x.mp4" plays as a video).  files: documents people can open.
   team: names shown as tags.  inProgress: true = shows the school logo instead of photos. */
const ACHIEVEMENTS = [
  /* ---------- ELEMENTARY ---------- */
  {
    school: 0, title: "Grade 6 with Honors", badge: "General average: 91", date: "Batch 2019-2020",
    desc: "I graduated Grade 6 with Honors and a general average of 91, batch 2019-2020. This completed my elementary years from 2014 to 2020.",
    tags: ["With Honors", "Average 91", "Grade 6", "Batch 2019-2020"],
    photos: [{ src: "images/grade6.jpg", cap: "Grade 6 graduation, with my medals" }]
  },

  /* ---------- JUNIOR HIGH ---------- */
  {
    school: 1, mini: true, group: "Recognition days & graduation",
    title: "Grade 8 with Honors", badge: "General average: 91", date: "School Year 2021-2022",
    desc: "I graduated Grade 8 with Honors and a general average of 91 during the Recognition Day of Urdaneta City National High School.",
    tags: ["With Honors", "Average 91", "Grade 8"],
    photos: [{ src: "images/jh8.jpg", cap: "Recognition Day, Grade 8" }]
  },
  {
    school: 1, mini: true, group: "Recognition days & graduation",
    title: "Grade 9 Graduate", badge: "General average: 90", date: "Batch 2022-2023",
    desc: "I graduated Grade 9 with a general average of 90, batch 2022-2023.",
    tags: ["Grade 9", "Average 90", "Batch 2022-2023"],
    photos: [{ src: "images/jh9.jpg", cap: "Recognition Day, Grade 9" }]
  },
  {
    school: 1, mini: true, group: "Recognition days & graduation",
    title: "Grade 10 Graduate", badge: "General average: 92", date: "Batch 2023-2024",
    desc: "I graduated Grade 10 with a general average of 92, batch 2023-2024, and completed Junior High School.",
    tags: ["Grade 10", "Average 92", "Batch 2023-2024", "Completer"],
    photos: [{ src: "images/jh10.jpg", cap: "Grade 10 graduation day" }]
  },
  {
    school: 1, group: "Campus journalism · Tanglaw",
    title: "Photojournalist of Tanglaw", badge: "Won Photojournalist", date: "Junior High",
    desc: "I won as Photojournalist of Tanglaw, our school publication, with this photo that I took.",
    tags: ["Tanglaw", "Photojournalism", "Photojournalist"],
    photos: [{ src: "images/jhphoto.jpg", cap: "The photo that won me Photojournalist" }]
  },
  {
    school: 1, group: "Campus journalism · Tanglaw",
    title: "DSPC Champion", badge: "First Place, Online Publishing", date: "November 2022",
    desc: "Tanglaw won the championship at the Division Schools Press Conference (DSPC) in Online Publishing, in collaboration with our Online Publishing team in Journalism. My roles were Photojournalist and Layout Artist.",
    tags: ["DSPC", "Champion", "Online Publishing", "Photojournalist", "Layout Artist"],
    photos: [
      { src: "images/dspc1.jpg", cap: "Our team with our certificates" },
      { src: "images/dspc2.jpg", cap: "Certificate of Recognition, First Place" },
      { src: "images/dspc3.jpg", cap: "Working on our entry" }
    ]
  },

  /* ---------- SENIOR HIGH ---------- */
  {
    school: 2, title: "Graduated with High Honors", badge: "General average: 97", date: "May 16, 2026",
    desc: "I graduated from Senior High School (Grade 12) with High Honors and a general average of 97. I finished the Academic Track, STEM strand, with Batch Pagsinta 2026 of International Colleges for Excellence in Urdaneta City.",
    tags: ["High Honors", "Average 97", "STEM", "Batch 2026"],
    layout: "top",
    photos: [
      { src: "images/grad1.jpg", cap: "On stage at the graduation ceremony" },
      { src: "images/grad2.jpg", cap: "Graduation portrait" },
      { src: "images/grad3.jpg", cap: "My diploma" }
    ]
  },
  {
    school: 2, title: "Research Defended", badge: "Defended with my groupmates", date: "School Year 2025-2026",
    desc: "Our research, “Utilizing Aratiles as an Alternative Sugar for Diabetic People in Urdaneta City,” was defended by our STEM 12 group. Even though a study like this usually needs DOST support, we made it possible.",
    photos: [
      { src: "images/res1.jpg", cap: "Our group and teachers after the defense" },
      { src: "images/res2.jpg", cap: "Presenting our research" },
      { src: "images/res3.jpg", cap: "Congratulation notes from our teachers" },
      { src: "videos/defense.jpg", cap: "Celebrating after the defense", video: "videos/defense.mp4" }
    ],
    stats: [
      { n: "3 kg", l: "aratiles per batch" }, { n: "30", l: "survey respondents" },
      { n: "70%", l: "happy with the taste" }, { n: "100%", l: "liked the product" }
    ],
    files: [{ label: "Read the research paper (PDF)", src: "files/research.pdf" }],
    teamLabel: "Researchers",
    team: ["Trisha May R. Pasol", "St. Jhun P. Maling", "Jamilla M. Marron", "Kelvin Roi O. Mortera", "Julia Angela P. Miguel", "Francis Rodolf C. Quero (me)"]
  },

  /* ---------- COLLEGE (in progress) ---------- */
  {
    school: 3, inProgress: true, title: "BS Information Technology", badge: "In progress", date: "2026 - Present",
    desc: "I am now studying BS Information Technology at the University of the Cordilleras. My college journey has just begun, and my achievements will be added here as I earn them.",
    tags: ["In progress", "BSIT", "University of the Cordilleras"],
    photos: []
  }
];

/* Family. Order: Father, Mother, Me, Brother. */
const FAMILY = [
  { role: "Father",  name: "Father's name",  sub: "Occupation", desc: "Write something about your father and what he taught you.", tags: ["Hardworking", "Supportive"] },
  { role: "Mother",  name: "Mother's name",  sub: "Occupation", desc: "Write something about your mother and what she means to you.", tags: ["Caring", "Strong"] },
  { role: "Me",      name: "Francis Rodolf C. Quero", sub: "BSIT Student", desc: "Write about how your family shaped who you are today.", tags: ["Dreamer", "Learner"] },
  { role: "Brother", name: "Brother's name", sub: "Age / School / Work", desc: "Write something about your brother and your memories together.", tags: ["Funny", "Loyal"] }
];
