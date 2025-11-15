import type { Presentation } from "../../stock/types";

const uuid = crypto.randomUUID.bind(crypto);

const initialState: Presentation = {
  name: "Стартовое название",
  slides: [
    {
      id: uuid(),
      background: { src: "#708d58ff", type: "color" },
      slideObjects: [
        {
          id: uuid(),
          x: 500,
          y: 500,
          w: 200,
          h: 100,
          type: "text",
          text: "Hello!",
          font: "Times New Roman",
          size: 28,
        },
        {
          id: uuid(),
          x: 100,
          y: 200,
          w: 600,
          h: 300,
          type: "text",
          text: "Проверка",
          font: "Arial",
          size: 40,
        },
        {
          id: uuid(),
          x: 300,
          y: 50,
          w: 200,
          h: 150,
          type: "image",
          src: "https://www.wondercide.com/cdn/shop/articles/Upside_down_gray_cat.png?v=1685551065",
        },
        {
          id: uuid(),
          x: 600,
          y: 150,
          w: 400,
          h: 250,
          type: "image",
          src: "https://static.vecteezy.com/system/resources/thumbnails/002/098/203/small_2x/silver-tabby-cat-sitting-on-green-background-free-photo.jpg",
        },
      ],
    },
    {
      id: uuid(),
      background: {
        src: "https://static.tildacdn.com/tild6137-3037-4837-b437-616464646636/10-min.jpg",
        type: "picture",
      },
      slideObjects: [
        {
          id: uuid(),
          x: 500,
          y: 50,
          w: 400,
          h: 200,
          type: "text",
          text: "Hello!",
          font: "Calibri",
          size: 60,
        },
        {
          id: uuid(),
          x: 400,
          y: 600,
          w: 200,
          h: 100,
          type: "text",
          text: "Hello World!",
          font: "Times New Roman",
          size: 30,
        },
        {
          id: uuid(),
          x: 200,
          y: 100,
          w: 200,
          h: 150,
          type: "image",
          src: "https://images.ctfassets.net/ub3bwfd53mwy/5WFv6lEUb1e6kWeP06CLXr/acd328417f24786af98b1750d90813de/4_Image.jpg?w=750",
        },
        {
          id: uuid(),
          x: 700,
          y: 400,
          w: 240,
          h: 200,
          type: "image",
          src: "https://ontariospca.ca/wp-content/uploads/2018/08/Adopting-shelter-cat.jpg",
        },
      ],
    },
    {
      id: uuid(),
      background: { type: "color", src: "#632626ff" },
      slideObjects: [
        {
          id: uuid(),
          x: 500,
          y: 330,
          w: 300,
          h: 300,
          type: "text",
          text: "Hello!",
          font: "Times New Roman",
          size: 45,
        },
      ],
    },
  ],
  mainSlide: {
    index: 0,
    width: 1300,
    height: 800,
  },
  selection: {
    slidesId: [],
    objsInfo: [],
  },
};

export default initialState;
