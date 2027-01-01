/**
 * Result details.
 *
 * @typedef {{details: object}} Result
 */

/**
 * A collection of items.
 *
 * @typedef {{items: string[]}} Collection
 * @property {Array<Object>} items - The items.
 */

/**
 * Read the supplied value.
 *
 * @param {Object|string} value - The original value.
 *
 * @returns {string} The value as a string.
 */
export function readValue(value) {
    return String(value);
}

/**
 * Return an empty list.
 *
 * @returns {object[]} The list.
 */
export function list() {
    return [];
}

/** @type {object} */
export const value = {};
