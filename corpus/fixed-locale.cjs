'use strict';
// Offline annual builds run in a dedicated process with one immutable translation table.
const i18n = require('../vendor/iztro/lib/i18n/index.js');
i18n.setLanguage('zh-TW');
const translate = i18n.t;
const reverse = i18n.kot;
const translations = new Map();
const namespaces = new Map();
i18n.t = (key) => {
  if (!translations.has(key)) translations.set(key, translate(key));
  return translations.get(key);
};
i18n.kot = (value, namespace) => {
  if (!namespaces.has(namespace)) namespaces.set(namespace, new Map());
  const keys = namespaces.get(namespace);
  if (!keys.has(value)) keys.set(value, reverse(value, namespace));
  return keys.get(value);
};
