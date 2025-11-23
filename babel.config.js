module.exports = {
  presets: ['module:@react-native/babel-preset'],
   plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: [
          '.ios.js',
          '.android.js',
          '.js',
          '.jsx',
          '.ts',
          '.tsx',
          '.json',
        ],
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@navigation': './src/navigation',
          '@utils': './src/utils',
          '@services': './src/services',
          '@assets': './src/assets',
          '@styles': './src/styles',
          '@store': './src/store',
          '@': './src',
        },
      },
    ],
  ],
};
