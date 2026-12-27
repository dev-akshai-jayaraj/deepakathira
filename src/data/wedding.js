// All invitation content lives here — edit text without touching components.
// Wording translated from the printed Malayalam card in content_client/.

const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const wedding = {
  groom: "Deepak",
  bride: "Athira",
  occasion: "Evening Reception",
  cover: { lead: "You are invited to the evening reception of" },
  heroPhoto: { src: img("hills.jpg"), alt: "Athira and Deepak in the tea hills" },

  letter: {
    greeting: "Dear friend,",
    ourSon: "Our son",
    marrying: "is getting married to",
    brideParents: "Daughter of Mr. Pradeep C.\u00a0S. & Mrs. Lisha Pradeep",
    brideHome: "Chanassery House, Paingode, Vallivattom P.O., Thrissur",
    request:
      "We warmly invite you and your family to join us at the reception held to celebrate the wedding, and to bless the couple with your presence.",
    withLove: "With love,",
    hosts: "Mr. Muraleedharan K.\u00a0V. & Mrs. Sheena Muraleedharan",
    hostsHome: "Kandengattil House, Chenthrappinni East P.O., Thrissur",
  },

  // The date stays hidden on the page until the guest lights the lamps.
  date: { day: "24", long: "Sunday, 24 January 2027" },

  // Shown as equal panels, in this order. `sky` picks the panel's colours: morning, midday or evening.
  functions: [
    {
      sky: "morning",
      kind: "Thalikettu",
      time: "", // not printed on either card
      venue: "Sreekrishna Temple",
      address: "Guruvayur",
      map: "https://www.google.com/maps/search/?api=1&query=Guruvayur+Sree+Krishna+Temple",
    },
    {
      // from the bride's card (RSVP-AATHIRA/client_photos)
      sky: "midday",
      kind: "Wedding celebration",
      time: "11 AM to 2 PM",
      venue: "M.\u00a0D. Convention Centre",
      address: "Konathukunnu",
      map: "https://www.google.com/maps/search/?api=1&query=M.+D.+Convention+Centre+Konathukunnu",
    },
    {
      sky: "evening",
      kind: "Evening reception",
      time: "6 to 8.30 PM",
      venue: "Diya Auditorium",
      address: "Chalingad Road, Ottathai Centre, Kaipamangalam",
      map: "https://share.google/sHze3M0lrzOHU7AeP", // the link behind the QR code on the card
    },
  ],

  gallery: [
    // cls places the photo in the layout (see .photo-- in styles.css)
    { cls: "wide", src: img("falls.jpg"), alt: "Athira and Deepak by the waterfall", width: 1280, height: 720 },
    { cls: "tall", src: img("hills.jpg"), alt: "Athira and Deepak in the tea hills", width: 900, height: 1200 },
    { cls: "low", src: img("together.jpg"), alt: "Athira and Deepak sharing a dessert", width: 1280, height: 959 },
  ],

  compliments: "Dhanvin, Kedharnath",

  // Countdown + calendar (18:00–20:30 IST = 12:30–15:00 UTC)
  event: {
    title: "Wedding Reception of Deepak & Athira",
    startISO: "2027-01-24T18:00:00+05:30",
    startUTC: "20270124T123000Z",
    endUTC: "20270124T150000Z",
    location: "Diya Auditorium, Chalingad Road, Ottathai Centre, Kaipamangalam, Thrissur, Kerala",
    details: "Evening reception, 6:00 PM – 8:30 PM.",
  },

  // Background music, started when the guest opens the invitation. The track is in
  // public/audio/. It begins `start` seconds in (0:33) and loops back to there. No files = no music button.
  music: { title: "Music", files: ["audio/song1.m4a"], youtubeId: "", start: 33, volume: 70 },
};
