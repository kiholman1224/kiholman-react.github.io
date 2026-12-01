// Figures carried over from the Project 5 Data page.
// null means the value doesn't apply or isn't well measured.
export const STAT_GROUPS = [
  {
    id: "planets",
    title: "Planets",
    worlds: [
      { name: "Mercury", diameterKm: 4879, distanceAu: 0.39, gravity: 3.7, temperatureC: 167, note: "Smallest planet; closest to the Sun" },
      { name: "Venus", diameterKm: 12104, distanceAu: 0.72, gravity: 8.9, temperatureC: 464, note: "Hottest planet" },
      { name: "Earth", diameterKm: 12756, distanceAu: 1, gravity: 9.8, temperatureC: 15, note: "Our home" },
      { name: "Mars", diameterKm: 6792, distanceAu: 1.52, gravity: 3.7, temperatureC: -65, note: "The red planet" },
      { name: "Jupiter", diameterKm: 142984, distanceAu: 5.2, gravity: 24.8, temperatureC: -112, note: "Gas giant; largest planet" },
      { name: "Saturn", diameterKm: 120536, distanceAu: 9.58, gravity: 10.4, temperatureC: -140, note: "Gas giant" },
      { name: "Uranus", diameterKm: 51118, distanceAu: 19.2, gravity: 8.9, temperatureC: -195, note: "Ice giant" },
      { name: "Neptune", diameterKm: 49528, distanceAu: 30.1, gravity: 11.2, temperatureC: -200, note: "Ice giant" },
    ],
  },
  {
    id: "dwarf-planets",
    title: "Dwarf Planets",
    worlds: [
      { name: "Pluto", diameterKm: 2377, distanceAu: 39.5, gravity: null, temperatureC: null, note: "Kuiper Belt; 5 known moons" },
      { name: "Haumea", diameterKm: 1600, distanceAu: 43.1, gravity: null, temperatureC: null, note: "Oval-shaped from its fast spin; 2 known moons" },
      { name: "Ceres", diameterKm: 940, distanceAu: 2.77, gravity: null, temperatureC: null, note: "Asteroid belt; no known moons" },
      { name: "Eris", diameterKm: 2326, distanceAu: 67.8, gravity: null, temperatureC: null, note: "Beyond Neptune; 1 known moon" },
    ],
  },
  {
    id: "moons",
    title: "Moons",
    worlds: [
      { name: "Io", diameterKm: 3643, distanceAu: null, gravity: 1.8, temperatureC: null, note: "Orbits Jupiter; most volcanically active world" },
      { name: "Earth's Moon", diameterKm: 3475, distanceAu: null, gravity: 1.62, temperatureC: null, note: "Earth's only natural satellite" },
      { name: "Europa", diameterKm: 3122, distanceAu: null, gravity: 1.31, temperatureC: null, note: "Orbits Jupiter" },
      { name: "Titan", diameterKm: 5150, distanceAu: null, gravity: 1.35, temperatureC: null, note: "Orbits Saturn" },
    ],
  },
];
