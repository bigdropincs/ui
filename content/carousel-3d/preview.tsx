import React from "react";

import { ImageCarousel, ImageCarouselCanvas } from "./source";

const rootUrl =
  "https://sioqclveutcbhiqpzosv.supabase.co/storage/v1/object/public/ui/card-stack-1";

const cards = [
  { src: `${rootUrl}/uic.webp`, href: "https://ui.dropincs.com" },
  { src: `${rootUrl}/kyh.webp`, href: "https://big.dropincs.com" },
  { src: `${rootUrl}/tc.webp`, href: "https://tc.big.dropincs.com" },
  { src: `${rootUrl}/vg.webp`, href: "https://vibedgames.com" },
  { src: `${rootUrl}/found.webp`, href: "https://founding.so" },
  { src: `${rootUrl}/init.webp`, href: "https://init.big.dropincs.com" },
  { src: `${rootUrl}/data.webp`, href: "https://dataembed.com`" },
  { src: `${rootUrl}/ys.webp`, href: "https://yourssincerely.org" },
];

const Preview = () => {
  return (
    <ImageCarouselCanvas>
      <ImageCarousel images={cards.map((card) => card.src)} />
    </ImageCarouselCanvas>
  );
};

export default Preview;
