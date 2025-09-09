import type { Preview } from '@storybook/react';

import { initialize, mswLoader } from 'msw-storybook-addon';

import '../src/index.css';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

initialize();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  loaders: [mswLoader],
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: 'light',
        dark: 'dark',
      },
      defaultTheme: 'light',
      attributeName: 'data-mode',
    }),
  ],
};

export default preview;