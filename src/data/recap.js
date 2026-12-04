// SPIT 2027 Season Highlights and Interactive Recap Slides
// Built from verified placement dataset

export const recapData = {
  seasonTitle: "The Season, Replayed · SPIT 2027",
  latestPeriod: "October 2026",
  lastFiveCompanies: [
    {
      company: "Nouryon",
      slug: "nouryon",
      logo: "/logos/nouryon.svg",
      date: "26 Oct 2026",
      headline: "6 selections in Digital Apps & Engineering",
      pay: "₹35k/mo · ~14 LPA",
      type: "ppo",
      details: "6 confirmed selections in software engineering and enterprise digital applications."
    },
    {
      company: "GEP Worldwide",
      slug: "gep-worldwide",
      logo: "/logos/gep.svg",
      date: "22 Oct 2026",
      headline: "9 consulting & technical selections",
      pay: "CTC 9 LPA",
      type: "fulltime",
      details: "9 Senior Analyst Trainees selected across supply chain technology and digital consulting."
    },
    {
      company: "Barclays",
      slug: "barclays",
      logo: "/logos/barclays.png",
      date: "15 Oct 2026",
      headline: "12 Technology Graduate Developers + 14 Hack-O-Hire",
      pay: "CTC 15.05 LPA",
      type: "fulltime",
      details: "12 graduate developers confirmed at ₹15.05 LPA plus 14 additional offers via Barclays Hack-O-Hire, bringing Barclays' season total to 42 offers."
    },
    {
      company: "Capgemini",
      slug: "capgemini",
      logo: "/logos/capgemini.png",
      date: "08 Oct 2026",
      headline: "4 Alpha Stack developer selections",
      pay: "CTC 13 LPA",
      type: "fulltime",
      details: "4 candidates offered Capgemini's premier Alpha Stack role at ₹13.0 LPA."
    },
    {
      company: "AspectRatio",
      slug: "aspectratio",
      logo: "/logos/aspect-ratio.svg",
      date: "06 Oct 2026",
      headline: "3 Analyst selections",
      pay: "CTC 12 LPA",
      type: "fulltime",
      details: "3 candidates offered analytical and engineering roles at ₹12.0 LPA."
    }
  ],

  // Full slide cards for the interactive story reel player
  slides: [
    {
      id: 1,
      title: "SPIT 2027 Season Highlights",
      subtitle: "Sardar Patel Institute of Technology",
      badge: "Overview",
      stat: "302 Offers",
      text: "Placement season for SPIT's Class of 2027 records 302 confirmed selections across 53 premier multinationals and engineering leaders.",
      color: "var(--color-intern)"
    },
    {
      id: 2,
      company: "PhonePe",
      slug: "phonepe",
      logo: "/logos/phonepe.png",
      badge: "Highest Package",
      stat: "₹33 LPA",
      subtitle: "6 SDE Selections",
      text: "PhonePe recruited 6 Software Development Engineers with compensation of ₹33 LPA and ₹80,000/month internship stipend.",
      color: "var(--color-ppo)"
    },
    {
      id: 3,
      company: "JPMorgan Chase & Co.",
      slug: "jpmc",
      logo: "/logos/jpmc.svg",
      badge: "Top Recruiter",
      stat: "31 Offers",
      subtitle: "Highest Stipend ₹1.60L / mo",
      text: "JPMC led the season with 31 selections across CIB Banking, Corporate Risk, CADP, CIB FinTech, and CTC Risk.",
      color: "var(--color-fulltime)"
    },
    {
      id: 4,
      company: "Barclays",
      slug: "barclays",
      logo: "/logos/barclays.png",
      badge: "Top Recruiter",
      stat: "42 Offers",
      subtitle: "Graduate, Interns & Hack-O-Hire",
      text: "Barclays extended 12 Technology Graduate Developer roles at ₹15.05 LPA, 16 Summer Internships at ₹75,000/month, and 14 additional offers via Barclays Hack-O-Hire.",
      color: "var(--color-ppo)"
    },
    {
      id: 5,
      company: "ISS / STOXX",
      slug: "iss-stoxx",
      logo: "/logos/iss-stoxx.svg",
      badge: "High-Volume Tech Hiring",
      stat: "15 Offers",
      subtitle: "₹14.7 LPA CTC",
      text: "ISS / STOXX selected 15 Software Development Engineers with ₹14.7 LPA full-time package and ₹60,000/month stipend.",
      color: "var(--color-intern)"
    },
    {
      id: 6,
      company: "UBS & TransUnion",
      slug: "ubs",
      logo: "/logos/ubs.svg",
      badge: "AI & Platform Engineering",
      stat: "24 Combined Offers",
      subtitle: "Agentic AI & Quality Engineering",
      text: "UBS recruited 14 engineers including 4 Agentic AI Specialists, and TransUnion selected 10 software & quality engineers at ₹9.5 LPA.",
      color: "var(--color-fulltime)"
    }
  ]
};
