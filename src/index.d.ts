/**
 * Translate letters in a phone number to digits from a mobile keypad,
 * e.g. "1-800-FLOWERS" to "1-800-3569377". Letters with diacritics are
 * mapped to their base letter ("ąbc" to "222"); other characters are kept.
 *
 * @throws {TypeError} When phoneNumber is not a string.
 */
export function translate(phoneNumber: string): string;
