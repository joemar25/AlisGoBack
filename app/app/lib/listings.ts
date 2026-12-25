import type { StaticImageData } from "next/image";
import boracay from "@/static/photos/boracay.jpg";
import cagsawa from "@/static/photos/cagsawa.jpg";
import chocolateHills from "@/static/photos/chocolate-hills.jpg";
import coron from "@/static/photos/coron.jpg";
import donsol from "@/static/photos/donsol.jpg";
import magellansCross from "@/static/photos/magellans-cross.jpg";
import penafrancia from "@/static/photos/penafrancia.jpg";
import siargao from "@/static/photos/siargao.jpg";

export const islands = ["Luzon", "Visayas", "Mindanao"] as const;
export type Island = (typeof islands)[number];

export type Listing = {
  id: string;
  title: string;
  place: string;
  island: Island;
  description: string;
  /** Sample price in SOL. Nothing is for sale. */
  price: number;
  /** Length of the sample timer, which restarts when it runs out. */
  timerHours: number;
  image: StaticImageData;
};

/** DEMO DATA. The places are real; the prices and timers are made up. */
export const listings: Listing[] = [
  {
    id: "cagsawa",
    title: "Cagsawa Ruins",
    place: "Daraga, Albay",
    island: "Luzon",
    description: "The old church belfry, with Mayon Volcano behind it.",
    price: 0.6,
    timerHours: 33,
    image: cagsawa,
  },
  {
    id: "donsol",
    title: "Donsol Whale Shark",
    place: "Donsol, Sorsogon",
    island: "Luzon",
    description: "A whale shark just below the surface.",
    price: 0.75,
    timerHours: 51,
    image: donsol,
  },
  {
    id: "penafrancia",
    title: "Peñafrancia Basilica",
    place: "Naga, Camarines Sur",
    island: "Luzon",
    description: "The basilica on a bright, cloudy day.",
    price: 0.4,
    timerHours: 20,
    image: penafrancia,
  },
  {
    id: "chocolate-hills",
    title: "Chocolate Hills",
    place: "Carmen, Bohol",
    island: "Visayas",
    description: "One round green hill rising from the forest.",
    price: 0.5,
    timerHours: 77,
    image: chocolateHills,
  },
  {
    id: "boracay",
    title: "Boracay Shore",
    place: "Malay, Aklan",
    island: "Visayas",
    description: "Palm shadows across white sand.",
    price: 0.55,
    timerHours: 29,
    image: boracay,
  },
  {
    id: "siargao",
    title: "Siargao Palms",
    place: "Siargao, Surigao del Norte",
    island: "Mindanao",
    description: "A surfer walks home under the palms.",
    price: 0.7,
    timerHours: 64,
    image: siargao,
  },
  {
    id: "coron",
    title: "Kayangan Lake",
    place: "Coron, Palawan",
    island: "Luzon",
    description: "A clear lake ringed by limestone cliffs.",
    price: 0.65,
    timerHours: 46,
    image: coron,
  },
  {
    id: "magellans-cross",
    title: "Magellan’s Cross",
    place: "Cebu City, Cebu",
    island: "Visayas",
    description: "The chapel’s cross beneath its painted ceiling.",
    price: 0.45,
    timerHours: 15,
    image: magellansCross,
  },
];

export const formatSol = (amount: number) => `${amount.toFixed(2)} SOL`;

const commons = "https://commons.wikimedia.org/wiki/File:";
const licences = {
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const credit = (
  id: string,
  file: string,
  author: string,
  licence: keyof typeof licences,
) => ({
  id,
  title: listings.find((listing) => listing.id === id)!.title,
  author,
  source: commons + encodeURIComponent(file),
  licence,
  licenceUrl: licences[licence],
});

/** Required by the photo licences. Photos are resized and cropped to fit. */
export const photoCredits = [
  credit("chocolate-hills", "A Chocolat Hills Bohol 2017 v wonderfull.jpg", "Øyvind Holmstad", "CC BY-SA 4.0"),
  credit("boracay", "Beach in Boracay in May, 2014.JPG", "Choi2451", "CC BY-SA 3.0"),
  credit("siargao", "Siargao Island.jpg", "CharMel Creations", "CC BY-SA 4.0"),
  credit("coron", "Kayangan Lake (Coron, Palawan; 03-17-2024).jpg", "Patrickroque01", "CC BY-SA 4.0"),
  credit("magellans-cross", "Magellan's Cross - Cebu.jpg", "Edwin Juen Jr.", "CC BY-SA 4.0"),
];
