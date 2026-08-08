/**
 * Vehicle lineup data — real production Porsche press-style photographs
 * (hosted on Flickr's public CDN via Openverse). Each model keeps its primary
 * + gallery imagery. Replace `image`/`gallery` URLs with official Porsche
 * press assets when available.
 */

export type ModelSpecs = {
  /** Peak power in PS. */
  horsepower: number;
  /** Peak torque in Nm. */
  torque: number;
  /** 0–100 km/h in seconds. */
  acceleration: number;
  /** Top speed in km/h. */
  topSpeed: number;
  /** Combined fuel consumption / efficiency (l/100km or kWh/100km). */
  efficiency: number;
  /** Engine description. */
  engine: string;
};

export type Model = {
  id: string;
  /** Short display title, e.g. "911". */
  name: string;
  /** Full name, e.g. "Porsche 911". */
  fullName: string;
  /** Body style descriptor. */
  label: string;
  tagline: string;
  description: string;
  specs: ModelSpecs;
  /** Starting price in EUR. */
  price: number;
  /** Primary hero photograph (ultra-wide studio shot). */
  image: string;
  /** Extra photographs for the modal gallery. */
  gallery: string[];
  /** Accent hue used for glows + highlights. */
  accent: string;
  /** Optional video path relative to public/videos/. */
  video?: string;
};

const img = (server: string, id: string, size = "b") =>
  `https://live.staticflickr.com/${server}/${id}_${size}.jpg`;

export const models: Model[] = [
  {
    id: "911",
    name: "911",
    fullName: "Porsche 911",
    label: "Coupé / Cabriolet · Sports Car",
    tagline: "The icon, reborn.",
    description:
      "For six decades the 911 has been the benchmark of the sports car — an air-cooled heart in a body sculpted by obsession. Every surface, every line, exists to serve one feeling: the purest drive ever made.",
    specs: {
      horsepower: 450,
      torque: 530,
      acceleration: 3.7,
      topSpeed: 308,
      efficiency: 9.5,
      engine: "3.0L Twin-Turbo Flat-6",
    },
    price: 119000,
    image: img("2806", "9266140568_2d918fb007"),
    gallery: [
      img("8154", "7577956364_5cb996b4f8"),
      img("7647", "16342055764_a610b79018"),
    ],
    accent: "#c9a86a",
    video: "/videos/911.mp4",
  },
  {
    id: "taycan",
    name: "Taycan",
    fullName: "Porsche Taycan",
    label: "Electric Performance Saloon",
    tagline: "Electric. Beyond imagination.",
    description:
      "The Taycan proves electrification needs no compromise. With an 800-volt architecture and instantaneous torque, it delivers the response, poise and silence that redefine what a Porsche can be.",
    specs: {
      horsepower: 761,
      torque: 1050,
      acceleration: 2.5,
      topSpeed: 260,
      efficiency: 24.0,
      engine: "Dual-Electric AWD · 93.4 kWh",
    },
    price: 103000,
    image: img("65535", "48769974448_6a590dfc4f"),
    gallery: [
      img("65535", "48769974903_760a59c682"),
      img("65535", "48769973948_c30edbb6af"),
    ],
    accent: "#7fb5d6",
    video: "/videos/taycan.mp4",
  },
  {
    id: "panamera",
    name: "Panamera",
    fullName: "Porsche Panamera",
    label: "Luxury Sports Saloon",
    tagline: "Grand touring, perfected.",
    description:
      "The Panamera is the ultimate contradiction resolved — a sumptuous four-door tourer that corners like a sports car. Dynamic Chassis Control and an athletic V8 deliver effortless pace with unrivalled composure.",
    specs: {
      horsepower: 630,
      torque: 820,
      acceleration: 3.0,
      topSpeed: 315,
      efficiency: 11.2,
      engine: "4.0L Twin-Turbo V8",
    },
    price: 107000,
    image: img("8023", "7541642728_1366126beb"),
    gallery: [img("2519", "3708866563_f209c96763")],
    accent: "#b8bcc4",
    video: "/videos/panamera.mp4",
  },
  {
    id: "cayenne",
    name: "Cayenne",
    fullName: "Porsche Cayenne",
    label: "Performance SUV",
    tagline: "Every terrain. Unrelenting.",
    description:
      "The Cayenne brought sports-car DNA to the SUV without dilution. Adaptive air suspension, torque-vectoring and a throaty V8 make light work of any road — or no road at all.",
    specs: {
      horsepower: 650,
      torque: 850,
      acceleration: 3.3,
      topSpeed: 300,
      efficiency: 11.8,
      engine: "4.0L Twin-Turbo V8",
    },
    price: 92000,
    image: img("8534", "8643710403_6c8b810f1d"),
    gallery: [img("25", "42767454_c875032cb9")],
    accent: "#8a6a2f",
    video: "/videos/cayenne.mp4",
  },
  {
    id: "macan",
    name: "Macan",
    fullName: "Porsche Macan",
    label: "Compact Performance SUV",
    tagline: "The everyday enthusiast.",
    description:
      "Small enough for the city, sharp enough to embarrass much of the supercar set. The Macan delivers the agility and presence of a sports car wrapped in the practicality of a compact SUV.",
    specs: {
      horsepower: 380,
      torque: 520,
      acceleration: 4.3,
      topSpeed: 260,
      efficiency: 10.6,
      engine: "2.9L Twin-Turbo V6",
    },
    price: 66000,
    image: img("5156", "13628400165_e5b88e5f36"),
    gallery: [
      img("7176", "13628786454_a4402f29ff"),
      img("7131", "13628432963_8f63f06a39"),
    ],
    accent: "#c9a86a",
    video: "/videos/macan.mp4",
  },
  {
    id: "cayman",
    name: "718 Cayman",
    fullName: "Porsche 718 Cayman",
    label: "Mid-Engine Sports Car",
    tagline: "Pure sports. Pure emotion.",
    description:
      "Mid-engined balance, razor-sharp steering and a naturally aspirated howl that climbs to 9,000 rpm. The Cayman is the purest expression of Porsche's driving philosophy — one seat, one purpose.",
    specs: {
      horsepower: 420,
      torque: 420,
      acceleration: 4.4,
      topSpeed: 304,
      efficiency: 12.0,
      engine: "4.0L Flat-6 · 9000 rpm",
    },
    price: 75000,
    image: img("4491", "37481108986_89a4169871"),
    gallery: [
      img("3798", "33092200280_2b5202b40b"),
      img("4874", "46095201541_9f518bb6a2"),
    ],
    accent: "#e9d5a3",
    video: "/videos/cayman.mp4",
  },
];