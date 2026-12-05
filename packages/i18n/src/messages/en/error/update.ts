import { defineMessages } from "../../../message";

export const messages = defineMessages("error.update", {
  "error.update.unsupported": "Updates are available in installed desktop builds.",
  "error.update.notReady": "An update is not ready to install.",
  "error.update.restartFailed": "Zopb could not restart to install the update.",
  "error.update.downloadStalled": "The update download stopped responding. Try again.",
  "error.update.downloadStopped": "The update download stopped. Check the internet connection, then try again.",
  "error.update.installFailed": "Could not install the update. Quit and reopen Zopb, then try again.",
  "error.update.notInstalled": "The last restart did not install the update. Restart to try again.",
  "error.update.notInstalledAgain":
    "The update did not install again. Restart to open the download page, and install Zopb from there.",
  "error.update.needsAdministrator":
    "Zopb could not install the update by itself, because macOS asks for an administrator password to replace Zopb. Click Restart on this computer, then enter the password.",
  "error.update.downloadFailed": "Could not download the update. Try again.",
  "error.update.signatureNotConfirmed":
    "Zopb could not verify the update. Try again. If this error continues, download Zopb from zopb.zeaz.dev/download.",
  "error.update.checkFailed": "Could not check for updates. Try again.",
  "error.update.checkStalled": "The update check stopped responding. Try again.",
  "error.update.checkOffline": "Could not reach the update service. Check your internet connection, then try again.",
  "error.update.checkUnavailable":
    "The update service did not answer. Zopb tries again on its own in a few minutes.",
  "error.update.checkNoRelease":
    "No published update was found for this platform. Zopb tries again on its own in a few minutes.",
  "error.update.managedByNix": "Nix installs updates for this copy of Zopb. Update it with Nix.",
  "error.update.managedByHost":
    "Updates on this Mac are installed by the host. The update stays ready until the host's maintenance runs.",
  "error.update.siblingSession":
    "Another Zopb session is still running from this application. Stop Zopb in every other macOS user account first, then install the update again.",
  "error.update.siblingSessionSameAccount":
    "Another Zopb process is still running in this user account. Quit it, then install the update again.",
  "error.update.siblingCheckFailed": "Could not verify other Zopb sessions. Try again before installing.",
  "error.update.readOnlyLocation":
    "Zopb cannot install updates from this location. Quit Zopb. In Finder, drag Zopb into the Applications folder (if it is already there, drag it out and back in). Then open Zopb and install the update again.",
  "error.update.appImageMissing":
    "Zopb cannot install the update because its AppImage file was moved, renamed or replaced. Quit Zopb, then open the AppImage file again.",
  "error.update.appImageReadOnly":
    "Zopb cannot install updates in the folder of its AppImage file. Quit Zopb, move the AppImage file to a folder in your home folder, then open it and install the update again.",
  "error.update.remoteDisabled": "Updates from server admins are turned off on this computer.",
  "error.update.restartStarted": "Zopb is already restarting to install the update.",
  "error.update.alreadyRestarting": "Zopb is already restarting.",
});
