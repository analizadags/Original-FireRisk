import { IQuestion } from "@src/consts/types";

export type NestedItem = Record<string, IQuestion[]>;

type Item = {
  clause: string;
  section: string;
  header: string;
  question: string;
  typeAnswer: string;
  listAnswerLabels: string[];
  icon: number;
};
export const flattenQuestion = (nestedData: NestedItem[]) => {
  return nestedData.reduce((acc, group) => {
    Object.values(group).forEach((items) => acc.push(...items));
    return acc;
  }, [] as IQuestion[]);
};
