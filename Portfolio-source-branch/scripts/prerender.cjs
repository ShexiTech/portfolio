// Render the same React page into the production HTML for search and script-free access.
const fs = require('node:fs');
const path = require('node:path');
const React = require('react');
const {renderToString} = require('react-dom/server');
const babel = require('@babel/core');
const base = path.resolve(__dirname, '..');
process.env.PUBLIC_URL = new URL(require('../package.json').homepage).pathname.replace(/\/$/, '');
const source = path.join(base, 'src/Portfolio.jsx');
const compiled = babel.transformFileSync(source, {babelrc:false,configFile:false,presets:[['@babel/preset-env',{targets:{node:'current'}}],'@babel/preset-react']});
const temporary = path.join(base, 'build/.portfolio-render.cjs');
fs.writeFileSync(temporary, compiled.code);
try {
  const htmlPath = path.join(base, 'build/index.html');
  const shell = fs.readFileSync(htmlPath,'utf8');
  const marker = '<div id="root"></div>';
  if (!shell.includes(marker)) throw new Error('Missing React root in production template');
  const component = require(temporary).default;
  fs.writeFileSync(htmlPath,shell.replace(marker,()=>'<div id="root">'+renderToString(React.createElement(component))+'</div>'));
} finally { fs.unlinkSync(temporary); }
