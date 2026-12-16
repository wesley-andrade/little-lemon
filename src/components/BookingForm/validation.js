export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;

export const getToday = () => new Date().toLocaleDateString("en-CA");

export const validateDate = (date, today = getToday()) => {
  if (!date) return "Please choose a date.";
  if (date < today) return "The date cannot be in the past.";
  return "";
};

export const validateTime = (time) =>
  time ? "" : "No times available for this date.";

export const validateGuests = (guests) => {
  const number = Number(guests);
  if (
    guests === "" ||
    !Number.isInteger(number) ||
    number < MIN_GUESTS ||
    number > MAX_GUESTS
  ) {
    return `Enter a whole number from ${MIN_GUESTS} to ${MAX_GUESTS}.`;
  }
  return "";
};

export const validateBooking = ({ date, time, guests }, today) => {
  const errors = {
    date: validateDate(date, today),
    time: validateTime(time),
    guests: validateGuests(guests),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
};
