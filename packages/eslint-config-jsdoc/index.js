import eslintPluginJSDoc from 'eslint-plugin-jsdoc';

// https://github.com/gajus/eslint-plugin-jsdoc/blob/main/README.md

const jsdocRecommended = eslintPluginJSDoc.configs['flat/recommended'];
const coverageRules = [
  'jsdoc/require-jsdoc',
  'jsdoc/require-description',
  'jsdoc/require-param',
  'jsdoc/require-param-description',
  'jsdoc/require-param-name',
  'jsdoc/require-param-type',
  'jsdoc/require-property',
  'jsdoc/require-property-description',
  'jsdoc/require-property-name',
  'jsdoc/require-property-type',
  'jsdoc/require-returns',
  'jsdoc/require-returns-check',
  'jsdoc/require-returns-description',
  'jsdoc/require-returns-type',
  'jsdoc/require-yields',
  'jsdoc/require-yields-check',
];

const requireJsdocRule = ['warn', {
  require: {
    ArrowFunctionExpression: true,
    FunctionExpression: true,
    FunctionDeclaration: true,
    ClassExpression: true,
    ClassDeclaration: true,
    MethodDefinition: true,
  },
}];

const jsdocSyntaxRules = {
  ...Object.fromEntries(coverageRules.map((ruleName) => [ruleName, 'off'])),
  // https://github.com/gajus/eslint-plugin-jsdoc/blob/main/docs/rules/no-restricted-syntax.md
  'jsdoc/no-restricted-syntax': ['warn', {
    contexts: [{
      context: 'any',
      comment: 'JsdocBlock:has(JsdocTypeName[value=/^(object|Object)$/]' +
        ':not(JsdocTypeGeneric > .left, JsdocTypeNamePath > .left, JsdocTypeTypeof > .element,' +
        'JsdocBlock:has(JsdocTag[tag=/^(property|prop)$/][rawType!=""][name!=""]) > ' +
        'JsdocTag[tag=typedef][name!=""] > JsdocTypeName))',
      message: 'Use an explicit object shape, named typedef, or typed dictionary instead of a bare object type.',
    }],
  }],
  'jsdoc/no-defaults': 'off',
  'jsdoc/tag-lines': ['warn', 'any', {
    startLines: 1,
  }],
  'jsdoc/require-hyphen-before-param-description': ['warn', 'always'],
};

const jsdocCoverageRules = {
  ...Object.fromEntries(coverageRules.map((ruleName) => [ruleName, jsdocRecommended.rules[ruleName]])),
  'jsdoc/require-jsdoc': requireJsdocRule,
  'jsdoc/require-description': 'warn',
};

export const jsdocSyntax = [
  jsdocRecommended,
  {
    plugins: {
      jsdoc: eslintPluginJSDoc,
    },
    settings: {
      jsdoc: {
        // Keep check-types from overriding the bare-type warning or discouraging typed dictionaries.
        preferredTypes: { object: 'object', Object: 'Object' },
      },
    },
    rules: jsdocSyntaxRules,
  },
];

export const jsdocRequired = [
  {
    plugins: {
      jsdoc: eslintPluginJSDoc,
    },
    rules: jsdocCoverageRules,
  },
];

export default [
  ...jsdocSyntax,
  ...jsdocRequired,
];
