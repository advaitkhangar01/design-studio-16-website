export const STUDIO_INFO = {
  brandName: "DESIGN STUDIO 16",
  descriptor: "ARCHITECTURE • URBAN DESIGN • INTERIOR DESIGN",
  principalArchitect: "ARCHITECT - ABHIJIT MADHAO GAULKAR",
  principalNameShort: "Ar. Abhijit Madhao Gaulkar",
  qualification: "B.E. B. Arch.",
  email: "ddesignstudio.16@gmail.com",
  phoneDisplay: "+91 89567 72051",
  phoneHref: "tel:+918956772051",
  whatsappHref: "https://api.whatsapp.com/send/?phone=918956772051",
  addressLines: [
    "104, A, Pande Layout,",
    "Khamla, Nagpur,",
    "Maharashtra, India",
  ],
  addressFull: "104, A, Pande Layout, Khamla, Nagpur, Maharashtra, India",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5544.839730881936!2d79.06472292541565!3d21.10663624162819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2d85f0e07fddc58b%3A0xd14ce1d9e00456f4!2sDesign%20Studio%2016!5e0!3m2!1sen!2sin!4v1797959688813!5m2!1sen!2sin",
  crmPortalUrl: "https://crm.designstudio16.co.in",
  socials: {
    youtube: "https://www.youtube.com/@ar.abhijitgaulkar7529",
    threads: "https://www.threads.com/@ar_abhijit_gaulkar",
  },
  assets: {
    logoLight: "/assets/images/logo-white.jpg",
    logoDark: "/assets/images/logo-black.jpg",
    principalPortrait: "/assets/images/team/abhijit-gaulkar.png",
    heroImages: [
      {
        src: "/assets/images/hero/asra-twins-wardha-main-night.jpeg",
        width: 1600,
        height: 800,
        alt: "Asra Twins Building, Wardha — night main view by Design Studio 16",
      },
      {
        src: "/assets/images/hero/ashish-ambhore-bungalow-night.jpeg",
        width: 1600,
        height: 800,
        alt: "Ashish Ambhore Bungalow — night view by Design Studio 16",
      },
      {
        src: "/assets/images/hero/kalmeshwar-amenity-building-night.jpeg",
        width: 1600,
        height: 900,
        alt: "Kalmeshwar Amenity Building — night view by Design Studio 16",
      },
      {
        src: "/assets/images/hero/mandir-night.jpeg",
        width: 1600,
        height: 800,
        alt: "Mandir — night view by Design Studio 16",
      },
      {
        src: "/assets/images/hero/milind-bachawar-apartments-night.jpeg",
        width: 1448,
        height: 1086,
        alt: "Milind Bachawar Apartments — night view by Design Studio 16",
      },
    ],
  },
  philosophy: {
    heading: "Design with Purpose",
    paragraphs: [
      "At Design Studio 16, every project is approached with a commitment to spatial clarity, structural logic, and enduring architectural character.",
      "Combining engineering discipline with architectural creativity, the practice develops residential, commercial, hospitality, interior, and urban environments tailored to site context and client requirements.",
    ],
  },
  principalBio: [
    "With a strong foundation in both engineering and architecture (B.E., B. Arch.), Ar. Abhijit Madhao Gaulkar leads Design Studio 16 with an approach that unites technical precision and creative vision.",
    "His practice spans residential bungalows, commercial complexes, hospitality destinations, urban spaces, and bespoke interiors across Nagpur and Vidarbha.",
  ],
  processStages: [
    {
      step: "01",
      title: "Research & Site Analysis",
      summary:
        "Thorough study of site conditions, spatial constraints, regulatory norms, and project objectives before any line is drawn.",
    },
    {
      step: "02",
      title: "Conceptual Design",
      summary:
        "Collaborative, iterative spatial planning and massing studies aligned with functional requirements and budget.",
    },
    {
      step: "03",
      title: "Development & Detailing",
      summary:
        "Refining architectural drawings, material palettes, structural coordination, and municipal sanction documentation.",
    },
    {
      step: "04",
      title: "Execution & Delivery",
      summary:
        "Continued technical oversight through construction so the built space remains faithful to the architectural intent.",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Ongoing Projects", href: "/ongoing-projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
