/**
 * Calculate my current age. If either monthCompare or dayCompare are are false
 * (by having a negative value), then I still havent had my birthday for that
 * year. Otherwise both would be true.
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
