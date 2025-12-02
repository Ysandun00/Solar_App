export const addSixMonths = (date) => {
  const d = new Date(date);
  d.setMonth(d.getMonth() + 6);
  return d;
};
