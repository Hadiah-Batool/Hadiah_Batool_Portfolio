// src/components/data/art.js

import d1 from "../../assets/art/digital/ButterFly_V2.png";
import d2 from "../../assets/art/digital/Flowers.png";

import c1 from "../../assets/art/conventional/conventional_1.webp";
import c2 from "../../assets/art/conventional/conventional_2.webp";
import c3 from "../../assets/art/conventional/conventional_3.webp";
import c4 from "../../assets/art/conventional/conventional_4.webp";

export const ART = {
  digital: [
    { id: "d1", src: d1, title: "Copium", year: "2026" },
    { id: "d2", src: d2, title: "Hopium", year: "2026" },
  ],
  conventional: [
    { id: "c1", src: c1, title: "TOXIC_GRAFFITI", year: "2024" },
    { id: "c2", src: c2, title: "BUTTERFLY",      year: "2024" },
    { id: "c3", src: c3, title: "FAZED_GRAFFITI", year: "2024" },
    { id: "c4", src: c4, title: "DUST_GRAFFITI",  year: "2024" },
  ],
};
