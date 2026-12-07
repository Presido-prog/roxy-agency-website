/* ============================================================
   PRESIDO ACADEMY — edit links and prices in this file only.
   Pride has no own course checkout yet. Every checkout URL below
   is a PLACEHOLDER ("#coming-soon"). When a real checkout exists,
   replace that course's "#coming-soon" with the full https:// link.
   Leave price as "Coming soon" until Pride sets one. Do not invent prices.
   Ask buttons use the WhatsApp, Telegram, and email already on the site.
   The page also reads content/settings.json and prefers those contacts.
   ============================================================ */
window.PRESIDO_ACADEMY = (function () {
  var links = {
    price: "Coming soon",
    checkout: {
      "bigo-live": "#coming-soon",
      "ai-story": "#coming-soon",
      "video-editing": "#coming-soon",
      "websites": "#coming-soon",
      "ebooks-kdp": "#coming-soon",
      "house-wiring": "#coming-soon",
      "laptop-repair": "#coming-soon",
      "fiverr": "#coming-soon"
    },
    whatsapp: "https://wa.me/2347065046266",
    telegram: "https://t.me/bigolivestreamers",
    telegramLabel: "t.me/bigolivestreamers",
    email: "bigosalary@gmail.com",
    whatsappText: "Hello Pride, I want to ask about this Presido Academy course: "
  };

  return {
    links: links,
    effortNote: "Results depend on your effort and practice.",
    courses: [
      {
        id: "bigo-live",
        icon: "📡",
        title: "BIGO Live streaming and becoming a signed host",
        blurb: "How to go live from your phone, and how joining Roxy BC works. In the BIGO app, search presido.",
        learn: "Go live, and learn how host signup at Roxy BC works.",
        modules: [
          { title: "A clear setup", text: "Light, sound, and a tidy corner so people can see and hear you." },
          { title: "Your first lives", text: "A simple show shape: greet people, talk, and close the stream kindly." },
          { title: "Joining the agency", text: "Search presido in BIGO, or use the Roxy invite link, so the application stays with this agency." },
          { title: "Staying safe", text: "18+ only. Never share a password, OTP, or PIN. Questions go to the agency group." }
        ]
      },
      {
        id: "ai-story",
        icon: "🎬",
        title: "AI animated story videos",
        blurb: "Short stories with characters who keep the same look, and lip-sync so each one speaks.",
        learn: "Build a short animated story with speaking characters.",
        modules: [
          { title: "Story first", text: "A short plot, a narrator, and characters you can describe the same way every time." },
          { title: "Pictures that match", text: "Prompts for a consistent face, outfit, and place." },
          { title: "Lip-sync", text: "Voices lined up so the character who is talking is the one whose mouth moves." },
          { title: "Say it is AI", text: "A plain note on the video when the pictures or voices were made with AI." }
        ]
      },
      {
        id: "video-editing",
        icon: "✂️",
        title: "Video editing",
        blurb: "Cut a phone clip into something people can follow: captions, sound, and a clean ending.",
        learn: "Edit a phone video with captions and balanced sound.",
        modules: [
          { title: "The cut", text: "Trim the quiet parts and keep the moment that matters." },
          { title: "Captions and sound", text: "Readable words, and music that does not cover the voice." },
          { title: "A phone frame", text: "Vertical layouts that fit short-video apps." },
          { title: "Export", text: "A file size and format you can actually post." }
        ]
      },
      {
        id: "websites",
        icon: "🌐",
        title: "Website building",
        blurb: "A simple business site people can read on a phone, with a way to reach you.",
        learn: "Publish a one-page site with a contact path.",
        modules: [
          { title: "One page", text: "A headline, what you offer, and proof you choose to show." },
          { title: "A way to reply", text: "A contact line and a WhatsApp button." },
          { title: "Phone layout", text: "Type, spacing, and buttons that are easy to tap." },
          { title: "Put it online", text: "Publish a static site without a heavy builder." }
        ]
      },
      {
        id: "ebooks-kdp",
        icon: "📘",
        title: "Ebooks, book writing, and Amazon KDP",
        blurb: "Plan a book, write a clear draft, and learn the self-publishing steps KDP asks for.",
        learn: "Take a book from outline to a KDP submission.",
        modules: [
          { title: "A topic you can finish", text: "Pick a subject you know and an outline you can stick to." },
          { title: "Draft and edit", text: "Write in passes, then cut what does not help the reader." },
          { title: "Cover and inside pages", text: "A simple cover and a file that meets KDP's layout rules." },
          { title: "Your own work", text: "Publish writing you have the right to use. No copied books." }
        ]
      },
      {
        id: "house-wiring",
        icon: "💡",
        title: "Electrical house wiring basics and plans",
        blurb: "How a simple house circuit is drawn, and how to read a basic wiring plan.",
        learn: "Read a simple wiring plan and know when to stop.",
        caution: "Not a substitute for a licensed electrician.",
        modules: [
          { title: "The idea of a circuit", text: "Supply, switch, load, and a return path, in plain language." },
          { title: "A plan on paper", text: "Symbols for lights and switches, and how a room is drawn." },
          { title: "Where study stops", text: "Live mains work belongs to a licensed electrician. This course does not send you into the walls." }
        ]
      },
      {
        id: "laptop-repair",
        icon: "💻",
        title: "Laptop and computer repair basics",
        blurb: "Name the main parts, run simple checks, and see when a repair is past a beginner.",
        learn: "Diagnose a laptop at a beginner level, safely.",
        caution: "Unplug power before you open a machine. Stop if you are unsure.",
        modules: [
          { title: "The parts", text: "Battery, storage, memory, fan, and screen — what each one is for." },
          { title: "First checks", text: "Power, heat, a full disk, and a fan path that is not blocked." },
          { title: "Know the limit", text: "Board-level repair and anything you do not understand waits for someone trained." }
        ]
      },
      {
        id: "fiverr",
        icon: "🧰",
        title: "Freelancing on Fiverr",
        blurb: "Set up a gig for a skill you can deliver, with a clear offer and a calm way to hand work over.",
        learn: "Write a gig page and a delivery checklist.",
        modules: [
          { title: "One skill", text: "Offer something you can finish, not a list of everything." },
          { title: "The gig page", text: "What is included, what is not, and how many revisions you mean." },
          { title: "Messages and files", text: "Ask for what you need, then deliver the files you promised." },
          { title: "A listing is not a queue", text: "A gig is a page people may find. It is not a promise of orders." }
        ]
      }
    ]
  };
})();
