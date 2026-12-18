'use strict';
// Small reader for authored text.md files. # is the title; ## starts a named section.
window.readWork = async function () {
  const response = await fetch('text.md', {cache: 'no-store'});
  if (!response.ok) throw new Error(`Could not load text.md (${response.status})`);
  const source = (await response.text()).replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const title = source.match(/^# (.+)$/m)?.[1];
  const parts = source.replace(/^# .*\n/, '').split(/^## (.+)$/m);
  const sections = {};
  for (let i = 1; i < parts.length; i += 2) sections[parts[i]] = parts[i + 1].trim();
  return {title, intro: parts[0].trim(), sections};
};
