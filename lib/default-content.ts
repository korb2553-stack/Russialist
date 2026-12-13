export const defaultContent = {
  site: {
    name: "RUSSIA LIST",
    tagline: "THE PEOPLE BEHIND RUSSIA",
    welcomeTitle: "MEET THE TEAM",
    welcomeText: "รายชื่อสมาชิกและทีมงาน RUSSIA",
    logoUrl: "",
    bannerUrl: "",
    backgroundUrl: "",
    footerText: "© RUSSIA LIST — ALL RIGHTS RESERVED"
  },

  theme: {
    background: "#090304",
    surface: "#16090c",
    text: "#f5eeee",
    muted: "#aa999b",
    accent: "#a80f20",
    avatarBorderColor: "#34343a",
    cardBorderColor: "#34343a",
    gradient: ["#090304", "#a80f20", "#e32636"],
    gradientAngle: 120,
    glow: true,
    font: "Prompt",
    headingFont: "Prompt"
  },

  categories: [
    {
      id: "owner",
      name: "OWNER",
      subtitle: "ผู้ก่อตั้งและเจ้าของ",
      order: 0
    },
    {
      id: "founder",
      name: "FOUNDERS",
      subtitle: "ผู้ร่วมก่อตั้ง",
      order: 1
    },
    {
      id: "admin",
      name: "ADMIN",
      subtitle: "ผู้ดูแลระบบ",
      order: 2
    },
    {
      id: "moderator",
      name: "MODERATOR",
      subtitle: "ทีมงานดูแลชุมชน",
      order: 3
    },
    {
      id: "staff",
      name: "STAFF",
      subtitle: "ทีมงาน",
      order: 4
    }
  ],

  members: [],

  music: {
    enabled: false,
    title: "RUSSIA MUSIC",
    mp3Url: "",
    youtubeUrl: "",
    playlist: true,
    volume: 50
  },

  display: {
    showDiscordId: false,
    showSocialLabels: false,
    memberColumns: 3,
    animation: true
  },

  updatedAt: null
};
