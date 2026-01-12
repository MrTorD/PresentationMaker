import type { JSONContent } from "@tiptap/react";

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
  content: JSONContent;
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
