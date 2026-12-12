/**
 * Calculate my current age. If either monthCompare or dayCompare is false,
 * I haven't had my birthday yet this year, so one year is taken off.
 *
 * This month-OR-day check is only correct because my birth month is December.
 * For any other month it is wrong: in the months after the birthday, a day
 * earlier than the birth day still takes a year off. A general version checks
 * the day only when the months are equal.
 *
 * @returns the correct computed age
 */
export function getCurrentAge(): number {
  const dateOfBirth = new Date(2000, 11, 16);
  const currentDate = new Date(Date.now());

  const monthCompare = currentDate.getMonth() - dateOfBirth.getMonth() >= 0;
  const dayCompare = currentDate.getDate() - dateOfBirth.getDate() >= 0;
  const computedAge = currentDate.getFullYear() - dateOfBirth.getFullYear();

  let correctAge = computedAge;

  if (!monthCompare || !dayCompare) {
    --correctAge;
  }

  return correctAge;
}
