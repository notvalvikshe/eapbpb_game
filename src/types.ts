export type Step = {
  id: string;
  question: string;
  dificulty: "easy" | "medium" | "hard";
  answer: { title: string; img: string };
  tips: Tip[];
};

export type Tip = {
  type: "text" | "image";
  title: string;
  cost: number;
  content: string;
};

export type Rating = {
  name: string;
  score: number;
};
