// I32 type.
//
// Note: These do not require explicit casting as that would be annoying when
//       doing math operations due to the lack of operator type overloading.
//
// eslint-disable-next-line @typescript-eslint/naming-convention
export type i32 = number;

export const MAX_I32_VALUE = 2 ** 31 - 1;
