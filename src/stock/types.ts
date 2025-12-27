export type Presentation = {
  name: string;
  id: string;
  slides: Slide[];
  mainSlide: {
    index: number;
    width: number;
    height: number;
  };
  selection: Selection;
};

export type Slide = {
  id: string;
  slideObjects: SlideObject[];
  background: Picture | Color;
};

export type Selection = {
  slidesId: string[];
  objsInfo: {
    objId: string;
    slideId: string;
  }[];
};

export type Color = {
  type: "color";
  src: string;
};

export type Picture = {
  type: "picture";
  src: string;
};

export type ImageField = BaseObject & {
  type: "image";
  src: string;
};

export type TextField = BaseObject & {
  text: string;
  font: string;
  size: number;
  content: any
  type: "text";
};

export type SlideObject = TextField | ImageField;

export type BaseObject = {
  x: number;
  y: number;
  w: number;
  h: number;
  id: string;
};
