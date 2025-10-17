let element: HTMLElement | null = null;
let rect: DOMRect | undefined;
let shiftX: number | null = null;
let shiftY: number | null = null;

const handleMouse = (event: MouseEvent) => move(event, element);

export function dragStart(
  elm: HTMLElement | null,
  setId: React.Dispatch<React.SetStateAction<string | null>>,
) {
  element = elm;
  rect = elm?.getBoundingClientRect();
  shiftX = shiftY = null;
  document.addEventListener("mousemove", handleMouse);
  document.onmouseup = () => setId(null);
}

export function dragEnd() {
  document.removeEventListener("mousemove", handleMouse);
  document.onmouseup = null;
  if (element)
    return {
      x: parseInt(element.style.left),
      y: parseInt(element.style.top),
      w: element.offsetWidth,
      h: element.offsetHeight,
      id: "newObject",
    };
}

function move(e: MouseEvent, elm: HTMLElement | null) {
  if (!elm || !rect) return;
  if (shiftX === null && shiftY === null) {
    shiftX = e.clientX - rect.left;
    shiftY = e.clientY - rect.top;
    return;
  }

  const parent = elm.offsetParent as HTMLElement;

  const x = e.pageX - parent.offsetLeft - shiftX!;
  const y = e.pageY - parent.offsetTop - shiftY!;
  const maxX = parent.offsetWidth - elm.offsetWidth;
  const maxY = parent.offsetHeight - elm.offsetHeight;

  // prettier-ignore
  elm.style.left = 
    (x <= 0) 
      ? "0" 
      : (x > maxX) 
        ? maxX + "px" 
        : x + "px";

  //prettier-ignore
  elm.style.top = 
    (y <= 0) 
      ? "0" 
      : (y > maxY) 
        ? maxY + "px" 
        : y + "px";
}
