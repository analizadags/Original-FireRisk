module.exports = {
  presets: ["module:metro-react-native-babel-preset"],
  plugins: [
    ["@babel/plugin-transform-private-methods", { loose: true }],
    ["@babel/plugin-transform-private-property-in-object", { loose: true }],
    [
      require.resolve("babel-plugin-module-resolver"),
      {
        cwd: "babelrc",
        extensions: [".ts", "json", ".tsx", ".js", ".ios.js", ".android.js"],
        alias: {
          "@src": "./src",
          "@assets": "./src/assets",
          "@components": "./src/components",
          "@screens": "./src/features",
          "@navigation": "./src/navigation",
        },
      },
    ],
    "react-native-reanimated/plugin",
  ],
};
