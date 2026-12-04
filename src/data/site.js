// ---------------------------------------------------------------------------
// Amzilek Nigeria Limited: site content
// Edit company details, services and products here; every page reads from this file.
// ---------------------------------------------------------------------------

export const company = {
  name: "Amzilek Nigeria Limited",
  shortName: "Amzilek",
  rc: "RC 1880443",
  tagline: "Import & Export of Agricultural Produce | Logistics Services | And Many More",
  address: {
    line1: "Rabiat Ajoke Shopping Plaza,",
    line2: "Molete, Ibadan.",
    full: "Rabiat Ajoke Shopping Plaza, Molete, Ibadan, Oyo State, Nigeria",
    mapQuery: "Rabiat Ajoke Shopping Plaza, Molete, Ibadan",
  },
  phone: "+234 805 040 0579",
  phoneHref: "tel:+2348050400579",
  whatsappHref: "https://wa.me/2348050400579",
  email: "info@amzilek.com",
  emailHref: "mailto:info@amzilek.com",
  hours: "Mon – Sat: 8:00 AM – 6:00 PM",
  // Add real profile URLs when available. Empty links are hidden automatically.
  socials: [
    { icon: "fa-brands fa-facebook-f", label: "Facebook", href: "" },
    { icon: "fa-brands fa-instagram", label: "Instagram", href: "" },
    { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", href: "" },
    { icon: "fa-brands fa-x-twitter", label: "X", href: "" },
  ],
};

// Contact form: set this to a form endpoint (Formspree, Web3Forms, your Laravel API…)
// to submit in the background. Leave empty and the form opens the visitor's
// email app with the message pre-filled, addressed to company.email.
export const contactEndpoint = "";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Contact", to: "/contact" },
];

export const services = [
  {
    slug: "export",
    icon: "fa-light fa-ship",
    title: "Export of Agricultural Produce",
    short:
      "We source quality Nigerian farm produce and prepare it for buyers abroad, from aggregation to cleaning, bagging and documentation.",
    points: [
      "Sourcing from trusted farmers and aggregators",
      "Cleaning, sorting and export-grade bagging",
      "Export documentation support",
      "Container stuffing and port coordination",
    ],
    image: "port",
  },
  {
    slug: "import",
    icon: "fa-light fa-boxes-stacked",
    title: "Import of Agricultural Produce",
    short:
      "We help Nigerian businesses bring in the agricultural commodities and inputs they need, handled carefully from order to delivery.",
    points: [
      "Supplier search and price negotiation",
      "Order follow-up and quality checks",
      "Clearing and onward delivery",
      "Reliable, transparent communication",
    ],
    image: "warehouse",
  },
  {
    slug: "logistics",
    icon: "fa-light fa-truck-fast",
    title: "Logistics Services",
    short:
      "Haulage, warehousing and delivery that move goods safely between farms, warehouses, markets and ports across Nigeria.",
    points: [
      "Farm-to-warehouse and warehouse-to-port haulage",
      "Short-term storage and handling",
      "Inter-state delivery",
      "Shipment tracking and updates",
    ],
    image: "haulage",
  },
  {
    slug: "more",
    icon: "fa-light fa-handshake",
    title: "General Trading & Supply",
    short:
      "Beyond produce and logistics, we take on general trading and supply contracts. Tell us what you need and we'll find a way to deliver it.",
    points: [
      "Bulk commodity supply",
      "Procurement on request",
      "Flexible order sizes",
      "Long-term supply partnerships",
    ],
    image: "farmland",
  },
];

// Commodities are typical Nigerian agro-trade lines; confirm with the client and edit freely.
export const products = [
  { icon: "fa-light fa-seedling", name: "Sesame Seeds", text: "Clean, sorted white and mixed sesame seeds in export bags." },
  { icon: "fa-light fa-acorn", name: "Cashew Nuts", text: "Raw cashew nuts sourced from producing states across Nigeria." },
  { icon: "fa-light fa-mug-hot", name: "Cocoa Beans", text: "Well-fermented, sun-dried cocoa beans from South-West farms." },
  { icon: "fa-light fa-pepper-hot", name: "Dried Ginger", text: "Split and dried ginger with strong aroma and low moisture." },
  { icon: "fa-light fa-flower", name: "Hibiscus Flower", text: "Dried hibiscus (zobo) petals, cleaned and graded." },
  { icon: "fa-light fa-droplet", name: "Shea Nuts & Butter", text: "Shea kernels and unrefined shea butter for food and cosmetics." },
  { icon: "fa-light fa-wheat-awn", name: "Grains & Legumes", text: "Soybeans, maize, sorghum and beans for food and feed buyers." },
  { icon: "fa-light fa-leaf", name: "And Many More", text: "Looking for something not listed? Send us a request." },
];

export const whyUs = [
  { icon: "fa-light fa-file-certificate", title: "Registered Company", text: "Fully registered with the Corporate Affairs Commission (RC 1880443)." },
  { icon: "fa-light fa-clipboard-check", title: "Quality First", text: "Produce is checked, cleaned and bagged to agreed specifications." },
  { icon: "fa-light fa-route", title: "End-to-End Handling", text: "One team from sourcing and storage to haulage and shipment." },
  { icon: "fa-light fa-comments", title: "Clear Communication", text: "Straight answers and regular updates at every stage of your order." },
];

export const processSteps = [
  { number: "01", title: "Tell Us Your Need", text: "Share the product, quantity, grade and destination you have in mind." },
  { number: "02", title: "Sourcing & Quality", text: "We source, inspect, clean and bag the produce to your specification." },
  { number: "03", title: "Documentation", text: "We prepare the paperwork needed for transport and shipment." },
  { number: "04", title: "Delivery", text: "Your goods are hauled, shipped or delivered and you get updates throughout." },
];

export const values = {
  about:
    "Amzilek Nigeria Limited is an Ibadan-based company working in the import and export of agricultural produce, logistics services and general trading. We connect Nigerian farms to local and international buyers and keep goods moving safely between them.",
  mission:
    "To deliver quality Nigerian agricultural produce and dependable logistics to our clients, with honesty, care and on-time delivery.",
  vision:
    "To be a trusted name in Nigerian agro-trade and logistics, known for the quality of our produce and the reliability of our service.",
};

export const faqs = [
  { q: "What products do you deal in?", a: "We trade a range of Nigerian agricultural produce, including seeds, nuts, spices and grains. See the Products page or contact us for a specific commodity." },
  { q: "Do you handle both export and local supply?", a: "Yes. We supply buyers within Nigeria and prepare produce for export, depending on what you need." },
  { q: "Can you move goods that you didn't supply?", a: "Yes. Our logistics services are open to other businesses that need haulage, storage or delivery." },
  { q: "How do I place an order or ask for a price?", a: "Call, email or send a message through the contact form with the product, quantity and destination, and we'll get back to you." },
];
