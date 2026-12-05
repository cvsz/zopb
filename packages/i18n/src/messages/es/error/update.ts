import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Las actualizaciones están disponibles en las versiones de escritorio instaladas.",
  "error.update.notReady": "No hay ninguna actualización lista para instalar.",
  "error.update.restartFailed": "Zopb no pudo reiniciarse para instalar la actualización.",
  "error.update.downloadStalled": "La descarga de la actualización dejó de responder. Inténtalo de nuevo.",
  "error.update.downloadStopped":
    "La descarga de la actualización se detuvo. Comprueba la conexión a internet y vuelve a intentarlo.",
  "error.update.installFailed":
    "No se pudo instalar la actualización. Cierra y vuelve a abrir Zopb e inténtalo de nuevo.",
  "error.update.notInstalled": "El último reinicio no instaló la actualización. Reinicia para intentarlo de nuevo.",
  "error.update.notInstalledAgain":
    "La actualización volvió a no instalarse. Reinicia para abrir la página de descarga e instala Zopb desde allí.",
  "error.update.needsAdministrator":
    "Zopb no pudo instalar la actualización por sí solo, porque macOS pide una contraseña de administrador para reemplazar Zopb. Haz clic en Reiniciar en este ordenador y luego introduce la contraseña.",
  "error.update.downloadFailed": "No se pudo descargar la actualización. Inténtalo de nuevo.",
  "error.update.signatureNotConfirmed":
    "Zopb no pudo verificar la actualización. Inténtalo de nuevo. Si el error continúa, descarga Zopb desde zopb.zeaz.dev/download.",
  "error.update.checkFailed": "No se pudieron buscar actualizaciones. Inténtalo de nuevo.",
  "error.update.checkStalled": "La búsqueda de actualizaciones dejó de responder. Inténtalo de nuevo.",
  "error.update.checkOffline":
    "No se pudo acceder al servicio de actualizaciones. Comprueba tu conexión a Internet e inténtalo de nuevo.",
  "error.update.checkUnavailable":
    "El servicio de actualizaciones no respondió. Zopb lo volverá a intentar automáticamente en unos minutos.",
  "error.update.checkNoRelease":
    "No se encontró ninguna actualización publicada para esta plataforma. Zopb lo volverá a intentar automáticamente en unos minutos.",
  "error.update.managedByNix": "Nix instala las actualizaciones de esta copia de Zopb. Actualízala con Nix.",
  "error.update.managedByHost":
    "El host instala las actualizaciones en este Mac. La actualización permanecerá lista hasta que se ejecute el mantenimiento del host.",
  "error.update.siblingSession":
    "Otra sesión de Zopb sigue ejecutándose desde esta aplicación. Primero detén Zopb en todas las demás cuentas de usuario de macOS y vuelve a instalar la actualización.",
  "error.update.siblingSessionSameAccount":
    "Otro proceso de Zopb sigue ejecutándose en esta cuenta de usuario. Ciérralo y vuelve a instalar la actualización.",
  "error.update.siblingCheckFailed":
    "No se pudieron verificar otras sesiones de Zopb. Inténtalo de nuevo antes de instalar.",
  "error.update.readOnlyLocation":
    "Zopb no puede instalar actualizaciones desde esta ubicación. Cierra Zopb. En Finder, arrastra Zopb a la carpeta Aplicaciones (si ya está allí, sácalo y vuelve a ponerlo). Después abre Zopb e instala la actualización de nuevo.",
  "error.update.appImageMissing":
    "Zopb no puede instalar la actualización porque su archivo AppImage se movió, se renombró o se reemplazó. Cierra Zopb y vuelve a abrir el archivo AppImage.",
  "error.update.appImageReadOnly":
    "Zopb no puede instalar actualizaciones en la carpeta de su archivo AppImage. Cierra Zopb, mueve el archivo AppImage a una carpeta de tu carpeta personal, ábrelo e instala la actualización de nuevo.",
  "error.update.remoteDisabled":
    "Las actualizaciones por parte de administradores del servidor están desactivadas en este equipo.",
  "error.update.restartStarted": "Zopb ya se está reiniciando para instalar la actualización.",
  "error.update.alreadyRestarting": "Zopb ya se está reiniciando.",
} as const satisfies PartialTranslation<typeof source>;
