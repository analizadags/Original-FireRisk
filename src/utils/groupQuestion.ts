import { IQuestion } from "@src/consts/types";

export const groupQuestion = (items: IQuestion[]) => {
  return items.reduce((acc, item) => {
    if (!acc[item.header]) {
      acc[item.header] = [];
    }
    acc[item.header].push(item);
    return acc;
  }, {} as Record<string, IQuestion[]>);
};
