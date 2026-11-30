export const business = {
  name: "Mirioto Construction, Supply and Dealer Limited",
  address: "Kuro Road, Nairobi, Kenya",
  phone: "+254 703 925 029",
  phoneLink: "tel:+254703925029",
  whatsapp: "https://wa.me/254703925029",
};

export const siteTitle = "Mirioto Construction | Construction & Infrastructure in Nairobi";
export const siteDescription =
  "Private website concept for Mirioto Construction, Supply and Dealer Limited, covering building, civil works, excavation, machinery hire and materials supply in Nairobi.";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Machinery Hire", href: "#machinery" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    id: "building",
    name: "Building Construction",
    option: "Building construction",
    description:
      "Building works shaped by the project brief, from structural development to construction delivery.",
    image: "building",
    alt: "Concrete structure and tower cranes at a construction site",
  },
  {
    id: "roads",
    name: "Road Construction",
    option: "Road construction",
    description:
      "Road development and associated civil works, scoped to the site and its infrastructure needs.",
    image: "roads",
    alt: "Road construction machinery working on a new surface",
  },
  {
    id: "excavation",
    name: "Excavation & Site Preparation",
    option: "Excavation and dumping",
    description:
      "Earthworks, site clearing, excavation and dumping to prepare a site for its next phase.",
    image: "excavation",
    alt: "Excavator bucket moving soil at a construction site",
  },
  {
    id: "paving",
    name: "Cabro Paving",
    option: "Cabro paving",
    description:
      "Interlocking paving for driveways, parking areas, walkways and other hard surfaces.",
    image: "paving",
    alt: "Interlocking concrete pavers being laid on a walkway",
  },
  {
    id: "landscaping",
    name: "Landscaping & Levelling",
    option: "Landscaping and levelling",
    description: "Ground levelling, land preparation and landscaping for usable outdoor spaces.",
    image: "landscaping",
    alt: "Ground and planting beds in a landscaped outdoor space",
  },
  {
    id: "equipment",
    name: "Heavy Machinery Hire",
    option: "Heavy machinery hire",
    description: "Discuss the equipment, site conditions and hire period your work requires.",
    image: "machinery",
    alt: "A tracked excavator at a work site",
  },
  {
    id: "materials-supply",
    name: "Construction Materials Supply",
    option: "Construction materials supply",
    description:
      "Enquire about materials for your build, with specifications and quantities based on your requirements.",
    image: "materials",
    alt: "Construction materials shown for illustration",
  },
] as const;

type Project = {
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  alt: string;
  status: "example" | "approved";
};

export const projects: Project[] = [
  {
    title: "Building works",
    category: "Building",
    location: "Pending approval",
    description: "A place for verified scope, location and photographs of building works.",
    image: "project-building",
    alt: "Illustrative concrete building under construction",
    status: "example",
  },
  {
    title: "Road & civil works",
    category: "Road works",
    location: "Pending approval",
    description: "A place for an approved road or civil works case study.",
    image: "project-road",
    alt: "Illustrative road roller at a work site",
    status: "example",
  },
  {
    title: "Excavation & earthworks",
    category: "Excavation",
    location: "Pending approval",
    description: "A place for authorised earthworks details and site photography.",
    image: "project-earth",
    alt: "Illustrative excavator at an earthworks site",
    status: "example",
  },
];

type Equipment = {
  name: string;
  category: string;
  availability: string;
  specifications: string;
  terms: string;
  status: "example" | "approved";
};

export const equipment: Equipment[] = [
  {
    name: "Equipment profile",
    category: "To be confirmed",
    availability: "Not listed",
    specifications: "To be confirmed",
    terms: "Discuss your requirements",
    status: "example",
  },
];

export const materialCategories = [
  {
    title: "Materials by category",
    text: "The catalogue will list approved material categories once supplied. For now, tell us the type of material and its intended use.",
  },
  {
    title: "Specifications & quantities",
    text: "Share the dimensions, grade or other specifications you need, along with quantities and your project location.",
  },
  {
    title: "Availability & pricing",
    text: "Request a quotation to confirm what can be supplied. No stock, prices or delivery arrangements are listed in this concept.",
  },
];
