import countErrors from '../../utils/countErrors';

describe('countErrors', () => {
  it('returns 0 when there are no errors', () => {
    expect(countErrors({})).toBe(0);
  });

  it('counts top-level errors', () => {
    expect(
      countErrors({
        firstName: { type: 'required', message: 'Required' },
        lastName: { type: 'maxLength', message: 'Too long' },
      }),
    ).toBe(2);
  });

  it('counts nested errors', () => {
    expect(
      countErrors({
        address: {
          street: { type: 'required', message: 'Required' },
          city: { type: 'required', message: 'Required' },
        },
      }),
    ).toBe(2);
  });

  it('counts deeply nested errors', () => {
    expect(
      countErrors({
        company: {
          address: {
            geo: {
              lat: { type: 'min', message: 'Too small' },
            },
          },
        },
      }),
    ).toBe(1);
  });

  it('counts errors inside field arrays', () => {
    expect(
      countErrors({
        users: [
          { name: { type: 'required', message: 'Required' } },
          undefined,
          { name: { type: 'required', message: 'Required' } },
        ],
      } as never),
    ).toBe(2);
  });
});
