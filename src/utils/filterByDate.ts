import moment from "moment";

export const filterByDate = (lastDate: Date | string, period: number) => {
  console.log("🚀 ~ filterByDate ~ period:", period);
  const today = new Date();
  const weekAgo = new Date();
  weekAgo.setDate(today.getDate() - period);

  return Number(moment(new Date()).diff(lastDate, "w")) > period;
};
