module.exports = () => ({
  type: "watch-widget",
  name: "ZopbWatchComplication",
  displayName: "Zopb",
  bundleIdentifier: ".watchkitapp.widgets",
  deploymentTarget: "10.0",
  entitlements: {
    "com.apple.security.application-groups": ["group.run.zopb.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.zopb.mobile.watch"],
    "aps-environment": "development",
  },
  colors: {
    $accent: "#007CF7",
    $widgetBackground: "#000000",
  },
});
