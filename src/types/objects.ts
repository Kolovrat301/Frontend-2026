type TextObject = {
  id: string;
  type: 'text';
  x: number;
  y: number;
  width: number;
  height: number;
  content: string;
  fontFamily: string;
  fontSize: number;
  fontColor: string;
};

type ImageObject = {
  id: string;
  type: 'image';
  x: number;
  y: number;
  width: number;
  height: number;
  imageUrl: string;
};

type SlideObject = TextObject | ImageObject;

export type { TextObject, ImageObject, SlideObject };
