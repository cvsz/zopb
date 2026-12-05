import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.home.settings": "Impostazioni",
  "extension.browser.shareTabs": "Condividi le schede del browser",
  "extension.browser.shareTabsDescription":
    "Consenti agli agenti di vedere titoli e indirizzi delle schede aperte senza parametri di query e di chiedere prima di usare una scheda.",
  "extension.signIn.withApp": "Invia alle mie app Zopb",
  "extension.signIn.appDescription": "Inviamo una richiesta di accesso a Zopb sul tuo computer e sul tuo telefono.",
  "extension.signIn.email": "Email",
  "extension.signIn.approveTitle": "Approva sul tuo dispositivo",
  "extension.signIn.approveBody": "Apri Zopb su uno dei tuoi dispositivi e scegli questo numero.",
  "extension.signIn.number": "Numero {value}",
  "extension.signIn.deniedTitle": "Richiesta negata",
  "extension.signIn.deniedBody": "Qualcuno l’ha negata nell’app Zopb. Nessuno ha eseguito l’accesso.",
  "extension.signIn.blockedTitle": "Numero sbagliato",
  "extension.signIn.blockedBody": "Qualcuno ha scelto un altro numero nell’app Zopb. Nessuno ha eseguito l’accesso.",
  "extension.signIn.expiredTitle": "Richiesta scaduta",
  "extension.signIn.expiredBody": "Nessuno ha risposto entro 5 minuti. Nessuno ha eseguito l’accesso.",
  "extension.signIn.rateLimited": "Troppe richieste di accesso. Riprova tra {minutes} min.",
} as const satisfies PartialTranslation<typeof source>;
