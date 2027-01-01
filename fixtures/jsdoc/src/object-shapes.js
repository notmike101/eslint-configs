import { Stats } from 'node:fs';

/**
 * A user account.
 *
 * @typedef {{name: string}} User
 */

/**
 * Return the first user from the dictionary.
 *
 * @param {Object<string, User>} users - Users by name.
 *
 * @returns {User|undefined} The first user.
 */
function firstUser(users) {
    return Object.values(users)[0];
}

/** @type {Object.<string, number>} */
const counts = { example: 1 };

/** @type {Stats|undefined} */
const fileStats = undefined;

/** @type {typeof Object} */
const objectConstructor = Object;

/** @type {Object.name} */
const constructorName = Object.name;

/**
 * Named shape with explicitly declared fields.
 *
 * @typedef {object} NamedShape
 * @property {string} name - Display name.
 */

/** @type {NamedShape} */
const record = { name: 'Example' };

export { constructorName, counts, fileStats, firstUser, objectConstructor, record };
