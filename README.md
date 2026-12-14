## Install

```shell
npm install --save-dev git+ssh://git@github.com/ustudio/eslint-config-ustudio.git
```

This will automatically install `eslint` and `eslint-plugin-react`.

## Configuration

This package exports [flat config](https://eslint.org/docs/latest/use/configure/configuration-files)
arrays and requires ESLint 9 or later. Create an `eslint.config.js` in the root of your project:

```js
const ustudio = require('eslint-config-ustudio');

module.exports = [
  ...ustudio
];
```

Add a `lint` script to your `package.json`:

```json
{
  "scripts": {
    "lint": "eslint ."
  }
}
```

## Usage

Execute the following command:

```shell
npm run lint
```

### Lint in CI

Add the following to your `circle.yml`:

```yaml
test:
  pre:
    - npm run lint
```
