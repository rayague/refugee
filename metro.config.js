const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Fix for tslib resolution issue with framer-motion/moti
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === "tslib") {
    return {
      filePath: path.resolve(__dirname, "node_modules/tslib/tslib.js"),
      type: "sourceFile",
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

// Add custom resolution for lucide-react-native if it fails in default structure
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  "lucide-react-native": path.resolve(
    __dirname,
    "node_modules/lucide-react-native",
  ),
};

module.exports = withNativeWind(config, { input: "./src/global.css" });
