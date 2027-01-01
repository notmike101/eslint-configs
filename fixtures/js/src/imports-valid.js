import js from '@eslint/js';

import value, { value as namedValue } from './exports.js';

export const sum = value + namedValue;
export const recommended = js.configs.recommended;
