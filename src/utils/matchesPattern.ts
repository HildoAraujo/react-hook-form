/**
 * Checks a value against a pattern string taken from the field's config.
 */
const matchesPattern = (value: string, pattern: string, flags = '') => {
  const regex = new RegExp(pattern, flags);
  console.log('matchesPattern', pattern, value);
  return regex.test(value);
};

export default matchesPattern;
