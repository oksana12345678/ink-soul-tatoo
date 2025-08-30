import plugin from 'tailwindcss/plugin';

const tailwindConfig = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        'inner-custom': '2px 2px 14px 2px',
        'inner-custom-big': '0 0 32px 0',
        'avatar-custom': '0px 0 42px -18px',
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities, theme }) {
      const colors = theme('colors');

      // Розміри text-shadow
      const sizes = {
        sm: '1px 1px 2px',
        md: '2px 2px 4px',
        lg: '10px 10px 12px',
      };

      const textShadowUtilities = {};

      // Генеруємо класи для всіх кольорів та розмірів
      Object.keys(colors).forEach((colorName) => {
        const color = colors[colorName];
        if (typeof color === 'object') {
          Object.keys(color).forEach((shade) => {
            Object.keys(sizes).forEach((size) => {
              textShadowUtilities[
                `.text-shadow-${size}-${colorName}-${shade}`
              ] = {
                textShadow: `${sizes[size]} ${color[shade]}`,
              };
            });
          });
        } else {
          Object.keys(sizes).forEach((size) => {
            textShadowUtilities[`.text-shadow-${size}-${colorName}`] = {
              textShadow: `${sizes[size]} ${color}`,
            };
          });
        }
      });

      addUtilities(textShadowUtilities, ['responsive', 'hover']);
    }),
  ],
};

export default tailwindConfig;
