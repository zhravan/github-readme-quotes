const fs = require('fs');
const path = require('path');

// Keep the website in sync with the Markdown files outside the React source tree.
const documents = {
    'README.md': 'Implementation',
    'CONTRIBUTING.md': 'Contributing',
    'CODE_OF_CONDUCT.md': 'Code of Conduct',
};
const output = Object.entries(documents).map(([file, title]) => ({
    file,
    title,
    content: fs.readFileSync(path.resolve(__dirname, '../..', file), 'utf8'),
}));
fs.writeFileSync(path.resolve(__dirname, '../src/documents.json'), JSON.stringify(output));
