const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    alias: {
        '@components': `${__dirname}/src/components`,
        '@screens': `${__dirname}/src/screens`,
        '@navigation': `${__dirname}/src/navigation`,
        '@utils': `${__dirname}/src/utils`,
        '@services': `${__dirname}/src/services`,
        '@assets': `${__dirname}/src/assets`,
        '@styles': `${__dirname}/src/styles`,
        '@store': `${__dirname}/src/store`,
        '@': `${__dirname}/src`,
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
