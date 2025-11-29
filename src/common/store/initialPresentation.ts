import type { Presentation } from "../../stock/types";

const initialState: Presentation = {
  name: "Min presentation",
  id: "2",
  slides: [],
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
