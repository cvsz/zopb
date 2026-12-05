module.exports = () => ({
  type: "watch",
  name: "ZopbWatch",
  displayName: "Zopb",
  bundleIdentifier: ".watchkitapp",
  deploymentTarget: "10.0",
  icon: "../../assets/icons/app-icon.png",
  frameworks: ["WatchConnectivity", "WidgetKit", "AVFoundation"],
  entitlements: {
    "com.apple.security.application-groups": ["group.run.zopb.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.zopb.mobile.watch"],
  },
  colors: {
    $accent: "#FFFFFF",
  },
});
