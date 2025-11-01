import type {
  Presentation,
  Slide,
  TextField,
  Color,
  Picture,
  ImageField,
  BaseObject,
} from "./types";

export function createPresentation(
  name: string,
  mainSlideWidth: number = 1100,
  mainSlideHeight: number = 750,
): Presentation {
  return {
    name,
    slides: [],
    mainSlide: {
      index: 0,
      width: mainSlideWidth,
      height: mainSlideHeight,
    },
    selection: {
      slidesId: [],
      objsInfo: [],
    },
  };
}

export function changeName(p: Presentation, name: string): Presentation {
  return {
    ...p,
    name,
  };
}

export function changeMainSlide(
  p: Presentation,
  i: number,
  width: number = p.mainSlide.width,
  height: number = p.mainSlide.height,
): Presentation {
  return {
    ...p,
    selection: { ...p.selection, objsInfo: [] },
    mainSlide: {
      index: i,
      width: width,
      height: height,
    },
  };
}

export function addSlide(
  p: Presentation,
  background: Color | Picture = { type: "color", src: "#808080" },
): Presentation {
  const slide: Slide = {
    id: crypto.randomUUID(),
    background,
    slideObjects: [
      {
        x: 400,
        y: 270,
        w: 250,
        h: 150,
        type: "text",
        text: "Hello",
        font: "Times New Roman",
        size: 50,
        id: crypto.randomUUID(),
      },
    ],
  };
  return { ...p, slides: [...p.slides, slide] };
}

export function removeSlide(p: Presentation, id: string): Presentation {
  return { ...p, slides: p.slides.filter((s) => s.id !== id) };
}

export function changeSlidePosition(
  p: Presentation,
  sId: string,
  newI: number,
  isNewMainSlide?: boolean,
): Presentation {
  const slides = p.slides;
  const slide = p.slides.find((s) => s.id == sId);

  if (newI < 0) newI = 0;

  if (slide) {
    slides.splice(slides.indexOf(slide), 1);

    if (slides[newI] == undefined) slides.push(slide);
    else slides.splice(newI, 0, slide);

    const mainSlide: { index: number; width: number; height: number } = {
      ...p.mainSlide,
      index: isNewMainSlide ? newI : p.mainSlide.index,
    };

    return {
      ...p,
      mainSlide,
      slides,
    };
  }
  return p;
}

export function addText(
  p: Presentation,
  sId: string,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  font: string,
  size: number,
): Presentation {
  const obj: BaseObject = { x, y, w, h, id: crypto.randomUUID() };
  const t: TextField = { ...obj, text, font, size, type: "text" };
  const slides = p.slides;
  let slide = p.slides.find((s) => s.id == sId);
  if (slide) {
    const i = slides.indexOf(slide);
    slide = { ...slide, slideObjects: [...slide.slideObjects, t] };
    slides[i] = slide;
    return {
      ...p,
      slides,
    };
  }
  return p;
}

export function deleteObj(
  p: Presentation,
  sId: string,
  objId: string,
): Presentation {
  const slides = p.slides;
  const slide = p.slides.find((s) => s.id == sId);
  if (slide) {
    const i = slides.indexOf(slide);
    slide.slideObjects = slide.slideObjects.filter((o) => o.id != objId);
    slides[i] = slide;
    return {
      ...p,
      slides,
    };
  }
  return p;
}

export function addImage(
  p: Presentation,
  sId: string,
  x: number,
  y: number,
  w: number,
  h: number,
  src: string,
): Presentation {
  const obj: BaseObject = { x, y, w, h, id: crypto.randomUUID() };
  const image: ImageField = { ...obj, type: "image", src };
  const slides = p.slides;
  let slide = p.slides.find((s) => s.id == sId);
  if (slide) {
    const i = slides.indexOf(slide);
    slide = { ...slide, slideObjects: [...slide.slideObjects, image] };
    slides[i] = slide;
    return {
      ...p,
      slides,
    };
  }
  return p;
}

export function changeObjPositon(
  p: Presentation,
  sId: string,
  oId: string,
  x: number,
  y: number,
  w: number,
  h: number,
): Presentation {
  const slides = p.slides;
  const slide = slides.find((s) => s.id == sId);
  const o = slide?.slideObjects.find((o) => o.id == oId);

  if (slide && o) {
    slide.slideObjects[slide.slideObjects.indexOf(o)] = { ...o, x, y, w, h };
    slides[slides.indexOf(slide)] = { ...slide };
  }
  return { ...p };
}

export function editText(
  p: Presentation,
  sId: string,
  tId: string,
  text: string,
): Presentation {
  const slides = p.slides;
  const slide = slides.find((s) => s.id == sId);
  const t = slide?.slideObjects.find((t) => t.id == tId);

  if (slide && t && t.type === "text") {
    slide.slideObjects[slide.slideObjects.indexOf(t)] = { ...t, text };
    slides[slides.indexOf(slide)] = { ...slide };
    return { ...p };
  }
  return p;
}

export function changeTextSize(
  p: Presentation,
  sId: string,
  tId: string,
  size: number,
): Presentation {
  const slides = p.slides;
  const slide = slides.find((s) => s.id == sId);
  let t = slide?.slideObjects.find((t) => t.id == tId);

  if (slide && t && t.type == "text") {
    t = { ...t, size };
    return { ...p, slides };
  }
  return p;
}

export function changeFont(
  p: Presentation,
  sId: string,
  tId: string,
  font: string,
): Presentation {
  const slides = p.slides;
  const slide = slides.find((s) => s.id == sId);
  let t = slide?.slideObjects.find((t) => t.id == tId);

  if (slide && t && t.type == "text") {
    t = { ...t, font };
    return { ...p, slides };
  }
  return p;
}

export function changeBackground(
  p: Presentation,
  sId: string,
  src: string,
  type: "color" | "picture",
): Presentation {
  const slides = p.slides;
  const slide = slides.find((s) => s.id == sId);
  if (slide) {
    slide.background = { src, type };
    return {
      ...p,
      slides,
    };
  }
  return p;
}

export function addSlideToSelection(
  p: Presentation,
  ...sIds: string[]
): Presentation {
  return {
    ...p,
    selection: { ...p.selection, slidesId: [...p.selection.slidesId, ...sIds] },
  };
}

export function addObjectToSelection(
  p: Presentation,
  slideId: string,
  clearPrevious: boolean,
  ...objIds: string[]
): Presentation {
  const objInfos = objIds.map((objId) => {
    return { objId, slideId };
  });
  return {
    ...p,
    selection: {
      ...p.selection,
      objsInfo: clearPrevious
        ? [...objInfos]
        : [...p.selection.objsInfo, ...objInfos],
    },
  };
}

export function removeObjectFromSelection(
  p: Presentation,
  objId: string,
  slideId: string,
): Presentation {
  return {
    ...p,
    selection: {
      ...p.selection,
      objsInfo: p.selection.objsInfo.filter(
        (info) => info.objId !== objId && info.slideId !== slideId,
      ),
    },
  };
}
