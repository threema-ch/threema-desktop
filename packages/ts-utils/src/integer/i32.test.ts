import {describe, expect, it} from 'vitest';

import {MAX_I32_VALUE} from './i32.js';

describe('MAX_I32_VALUE', () => {
    it('equals 2^31 - 1', () => {
        // Assert
        expect(MAX_I32_VALUE).toBe(2147483647);
    });

    it('is the largest value representable as a signed 32-bit integer', () => {
        // Act
        const result = new Int32Array([MAX_I32_VALUE, MAX_I32_VALUE + 1]);

        // Assert
        expect(result[0]).toBe(MAX_I32_VALUE);
        expect(result[1]).not.toBe(MAX_I32_VALUE + 1);
    });
});
