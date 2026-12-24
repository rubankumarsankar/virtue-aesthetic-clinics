/** "10:30" → "10:30 am" */
const time = (value: string) => {
  const [hour, minutes] = value.split(":");
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) < 12 ? "am" : "pm"}`;
};

/** Opening hours as shown on the contact page, e.g. "10:30 am – 8:30 pm". */
export const scheduleText = ({ opens, closes }: { opens: string; closes: string }) => `${time(opens)} – ${time(closes)}`;
