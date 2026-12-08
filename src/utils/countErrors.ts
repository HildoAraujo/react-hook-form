import type { FieldErrors } from '../types';

import isObject from './isObject';

/**
 * Counts the field errors in a (possibly nested) errors object.
 */
const countErrors = (errors: FieldErrors, depth = 0): number => {
  let count = 0;

  for (const key in errors) {
    const error = errors[key];

    if (!isObject(error)) {
      continue;
    }

    if ('type' in error) {
      count++;
    } else if (depth < 2) {
      count += countErrors(error as FieldErrors, depth + 1);
    }
  }

  return count;
};

export default countErrors;
