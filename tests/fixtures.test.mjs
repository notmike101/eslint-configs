import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import path from 'node:path';

import { ESLint } from 'eslint';

import { fixtureCases } from '../scripts/lib/fixtures.mjs';

function collectMessages(results) {
  return results.flatMap((result) => result.messages);
}

function fixtureLinter(caseConfig, configFile = caseConfig.configFile, fix = false) {
  return new ESLint({
    cwd: caseConfig.fixtureDir,
    errorOnUnmatchedPattern: false,
    overrideConfigFile: path.join(caseConfig.fixtureDir, configFile),
    fix,
  });
}

function lintFixture(caseConfig, filePatterns, configFile) {
  return fixtureLinter(caseConfig, configFile).lintFiles(filePatterns);
}

for (const fixtureCase of fixtureCases) {
  test(`${fixtureCase.id} fixture accepts valid files`, async () => {
    const results = await lintFixture(fixtureCase, fixtureCase.validFiles);
    const messages = collectMessages(results);

    assert.equal(messages.length, 0, JSON.stringify(messages, null, 2));
  });

  for (const invalidFile of fixtureCase.invalidFiles) {
    test(`${fixtureCase.id} fixture rejects ${invalidFile.file}`, async () => {
      const results = await lintFixture(fixtureCase, [invalidFile.file]);
      const ruleIds = new Set(collectMessages(results).map((message) => message.ruleId).filter(Boolean));

      for (const expectedRuleId of invalidFile.expectedRuleIds) {
        assert.ok(ruleIds.has(expectedRuleId), `Expected ${expectedRuleId} in ${invalidFile.file}, but saw ${Array.from(ruleIds).join(', ')}`);
      }
    });
  }
}

const jsdocCase = fixtureCases.find((fixtureCase) => fixtureCase.id === 'jsdoc');

test('jsdoc syntax preset keeps coverage rules disabled', async () => {
  const results = await lintFixture(jsdocCase, ['src/missing-jsdoc.js'], 'eslint.syntax.config.js');
  const ruleIds = new Set(collectMessages(results).map((message) => message.ruleId).filter(Boolean));

  assert.ok(!ruleIds.has('jsdoc/require-jsdoc'));
});

test('jsdoc required preset keeps coverage rules enabled', async () => {
  const results = await lintFixture(jsdocCase, ['src/missing-jsdoc.js'], 'eslint.required.config.js');
  const ruleIds = new Set(collectMessages(results).map((message) => message.ruleId).filter(Boolean));

  assert.ok(ruleIds.has('jsdoc/require-jsdoc'));
  assert.deepEqual(collectMessages(await lintFixture(jsdocCase, ['src/generic-object.js'], 'eslint.required.config.js')), []);
});

const combinedConfig = 'eslint.combined.config.js';

for (const configFile of [jsdocCase.configFile, 'eslint.syntax.config.js', combinedConfig]) {
  test(`${configFile} warns about bare object types without rewriting them`, async () => {
    const eslint = fixtureLinter(jsdocCase, configFile, true);
    const [result] = await eslint.lintFiles(['src/generic-object.js']);
    assert.equal(result.output, undefined);
    assert.deepEqual(result.messages.map(({ ruleId, severity, line, column, fix }) => ({ ruleId, severity, line, column, fix })),
      [1, 7, 14, 25, 34].map((line) => ({ ruleId: 'jsdoc/no-restricted-syntax', severity: 1, line, column: 1, fix: undefined })));
    assert.deepEqual(collectMessages(await eslint.lintFiles(jsdocCase.validFiles)), []);
  });
}

test('combined JS and JSDoc fixes converge on the valid fixture', async () => {
  const filePath = 'src/object-shapes.js';
  const expected = await readFile(path.join(jsdocCase.fixtureDir, filePath), 'utf8');
  const source = expected.replace('users - Users', 'users Users').replace('    return Object.values', '  return Object.values');
  const eslint = fixtureLinter(jsdocCase, combinedConfig);
  const messages = collectMessages(await eslint.lintText(source, { filePath }));
  assert.deepEqual(new Set(messages.map(({ ruleId }) => ruleId)), new Set([
    '@stylistic/indent',
    'jsdoc/require-hyphen-before-param-description',
  ]));

  const fixer = fixtureLinter(jsdocCase, combinedConfig, true);
  const [result] = await fixer.lintText(source, { filePath });
  assert.equal(result.output, expected);
  assert.deepEqual(result.messages, []);
  const [stable] = await fixer.lintText(result.output, { filePath });
  assert.equal(stable.output, undefined);
  assert.deepEqual(stable.messages, []);
});

test('the consumer fixtures use ESLint 10', () => {
  assert.match(ESLint.version, /^10\./u);
});

for (const id of ['js', 'ts']) {
  test(`${id} regex autofix shortens the old optimization example and converges`, async () => {
    const config = fixtureCases.find((item) => item.id === id);
    const fixer = fixtureLinter(config, config.configFile, true);
    const [result] = await fixer.lintFiles([`src/regex-invalid.${id}`]);
    assert.equal(result.output, 'export const digits = /\\d+/;\n');
    assert.deepEqual(result.messages, []);
    const [again] = await fixer.lintText(result.output, { filePath: `src/regex-invalid.${id}` });
    assert.equal(again.output, undefined);
    assert.deepEqual(again.messages, []);
  });
}

test('regex optimizations report but do not rewrite an observable pattern source', async () => {
  const config = fixtureCases.find((item) => item.id === 'js');
  const fixer = fixtureLinter(config, config.configFile, true);

  for (const source of [
    'export const source = /[0-9]/.source;\n',
    'export const source = /[0-9]/.toString();\n',
    "export const source = /[0-9]/['source'];\n",
    "export const source = new RegExp('[0-9]').source;\n",
  ]) {
    const [result] = await fixer.lintText(source, { filePath: 'src/app.js' });
    assert.equal(result.output ?? source, source.replace("['source']", '.source'));
    assert.ok(result.messages.some(({ ruleId, fix }) => ruleId === 'regexp/prefer-d' && fix === undefined));
  }
});

test('named typedefs with typed property declarations are shapes, not bare object types', async () => {
  const linter = fixtureLinter(jsdocCase, combinedConfig);

  const cases = [
    ['object', '@property {string} name - Name.', false],
    ['Object', '@property {string} name - Name.', false],
    ['object', '', true],
    ['Object', '', true],
    ['object', '@property name - Name.', true],
    ['object', '@property {string}', true],
    ['object', '@prop {string} name - Name.', false],
    ['object', '@property {object} value - Value.', true],
    ['object', '@property {Array<object>} values - Values.', true],
    ['Array<object>', '@property {string} name - Name.', true],
  ];

  for (const [type, property, restricted] of cases) {
    const comment = ['/**', ' * A named shape.', ' *', ` * @typedef {${type}} NamedShape`, ...(property ? [` * ${property}`] : []), ' */', ''].join('\n');
    const linted = await linter.lintText(comment, { filePath: 'src/object-shapes.js' });
    const warnings = collectMessages(linted).filter(({ ruleId }) => ruleId === 'jsdoc/no-restricted-syntax');
    assert.equal(warnings.length > 0, restricted, comment);
  }
});
