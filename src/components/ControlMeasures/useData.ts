import { useState } from "react";

export const useData = () => {
  const [selectedAnswer, setSelectedAnswer] = useState<Record<string, string>>(
    {}
  );
  console.log(selectedAnswer);

  const menuOptions = (question: string) => [
    {
      label: "1 month",
      onSelect: () => {
        setSelectedAnswer((prev) => ({ ...prev, [question]: "1 month" }));
      },
    },
    {
      label: "3 month",
      onSelect: () => {
        setSelectedAnswer((prev) => ({ ...prev, [question]: "3 month" }));
      },
    },
    {
      label: "6 month",
      onSelect: () => {
        setSelectedAnswer((prev) => ({ ...prev, [question]: "6 month" }));
      },
    },
  ];
  return { selectedAnswer, menuOptions };
};
