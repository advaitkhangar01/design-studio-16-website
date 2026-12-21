export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  capabilities: string[];
  relatedCategoryIds: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "planning",
    title: "Architectural Planning",
    summary:
      "Comprehensive spatial planning balancing site potential, structural feasibility, and regulatory compliance.",
    description:
      "We provide comprehensive architectural planning for residential, commercial, institutional, and hospitality projects, ensuring efficient space utilization and adherence to local development regulations.",
    image: "/assets/images/services/residential-commercial.png",
    capabilities: [
      "Master Planning",
      "Site Analysis",
      "Space Utilization",
      "Zoning Compliance",
      "Structural Feasibility",
    ],
    relatedCategoryIds: ["09", "11", "06"],
  },
  {
    number: "02",
    slug: "interior-design",
    title: "Interior Design",
    summary:
      "Bespoke residential and commercial interiors crafted for material harmony, lighting, and everyday function.",
    description:
      "Our interior design practice creates refined environments that align architectural proportion with tactile materials, lighting design, and tailored furniture layouts.",
    image: "/assets/images/services/interior-design.jpg",
    capabilities: [
      "Residential Interiors",
      "Commercial Fit-outs",
      "Furniture Selection",
      "Lighting Design",
      "Material & Color Consultation",
    ],
    relatedCategoryIds: ["12"],
  },
  {
    number: "03",
    slug: "urban-design",
    title: "Urban Design",
    summary:
      "Public spaces, civic environments, and landscape-integrated master plans designed for community life.",
    description:
      "We design public spaces and urban environments that foster community interaction, clear circulation, and thoughtful integration with landscape and local context.",
    image: "/assets/images/services/landscape-architecture.png",
    capabilities: [
      "Public Spaces",
      "Streetscape Design",
      "Community Planning",
      "Sustainable Development",
      "Landscape Integration",
    ],
    relatedCategoryIds: ["01", "05"],
  },
  {
    number: "04",
    slug: "layout-design",
    title: "Layout Design",
    summary:
      "Precision-driven floor plans and site layouts engineered for clear circulation and optimal land use.",
    description:
      "From residential plot layouts to complex multi-level floor plans, we structure every square foot for logical movement, natural light, and practical execution.",
    image: "/assets/images/services/concept-development.png",
    capabilities: [
      "Floor Plans",
      "Furniture Layouts",
      "Circulation Planning",
      "Accessibility Design",
      "Space Optimization",
    ],
    relatedCategoryIds: ["09", "10", "11"],
  },
  {
    number: "05",
    slug: "sanction",
    title: "Sanction & Approvals",
    summary:
      "End-to-end municipal documentation and regulatory liaison so projects advance smoothly and legally.",
    description:
      "We manage the technical documentation and approval workflows required by local authorities, helping clients navigate building permits and statutory compliance.",
    image: "/assets/images/services/project-management.png",
    capabilities: [
      "Building Permits",
      "Municipal Approvals",
      "Regulatory Compliance",
      "Submission Documentation",
      "Authority Liaison",
    ],
    relatedCategoryIds: ["09", "02", "03"],
  },
  {
    number: "06",
    slug: "visualization",
    title: "3D Visualization",
    summary:
      "Photorealistic architectural renders and spatial studies to evaluate design decisions before construction.",
    description:
      "Before execution begins, our 3D visualization studies allow clients to inspect exterior elevations, interior lighting, and material compositions with clarity.",
    image: "/assets/images/services/renovation-restoration.jpg",
    capabilities: [
      "Photorealistic Renders",
      "Exterior & Interior Views",
      "3D Walkthroughs",
      "Lighting Simulation",
      "Material Studies",
    ],
    relatedCategoryIds: ["04", "08", "11"],
  },
];
