import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "O Zopb não conseguiu iniciar",
  "startup.failedBody":
    "{message}\n\nSeus dados locais não foram redefinidos nem sobrescritos. Consulte o guia de solução de problemas para ver os passos de recuperação.",
  "startup.archiveChangedTitle": "Arquivos do Zopb foram alterados",
  "startup.archiveChangedBody":
    "Outro programa alterou o arquivo app.asar do Zopb. O Zopb funciona agora, mas não vai abrir depois que você fechá-lo.\n\nPara reparar, instale o Zopb novamente. Seus dados locais são mantidos.",
  "startup.archiveChangedDownload": "Baixar Zopb",
  "startup.filesDamagedBody":
    "Alguns arquivos do Zopb estão danificados ou faltando.\n\nPara reparar, instale o Zopb novamente. Seus dados locais são mantidos.",
  "startup.newerDataUpdatingTitle": "Atualizando o Zopb",
  "startup.newerDataUpdatingBody":
    "Uma versão mais recente do Zopb salvou seus dados. O Zopb instala a versão mais recente e depois abre de novo.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataTitle": "Instale o Zopb mais recente",
  "startup.newerDataBody":
    "Uma versão mais recente do Zopb salvou seus dados, e esta versão ({version}) não consegue abri-los. Instale a versão mais recente para abrir seus dados.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataDownload": "Baixar Zopb",
  "startup.newerDataGuide": "Abrir guia",
  "startup.newerDataQuit": "Sair",
  "startup.newerDataLoopTitle": "A versão mais recente do Zopb não abriu",
  "startup.newerDataLoopBody":
    "Uma versão mais recente do Zopb salvou seus dados, e esta versão ({version}) não consegue abri-los. O Zopb {loopVersion} parou antes de abrir várias vezes seguidas, então ele não será instalado de novo.\n\nInstale uma versão mais recente que a {loopVersion} quando houver uma disponível. Para obter ajuda, abra o guia.\n\nSeus dados locais não foram redefinidos nem substituídos.",
  "startup.newerDataReleases": "Ver versões",
  "startup.recoveryWindowTitle": "Recuperação do Zopb",
  "startup.recoveryTitle": "O Zopb não abriu",
  "startup.recoveryBody": {
    one: "O Zopb {version} parou antes de abrir, {count} vez seguida. Seus dados locais não foram redefinidos nem substituídos.",
    other:
      "O Zopb {version} parou antes de abrir, {count} vezes seguidas. Seus dados locais não foram redefinidos nem substituídos.",
  },
  "startup.recoveryHint":
    "Tente novamente ou instale a última versão que abriu. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryHintLatest":
    "O Zopb não encontrou uma versão anterior que consiga abrir seus dados. Tente novamente ou instale a versão mais recente. Para obter ajuda, exporte o diagnóstico e envie o arquivo com seu relato.",
  "startup.recoveryRetry": "Tentar de novo",
  "startup.recoveryPreviousVersion": "Baixar versão anterior",
  "startup.recoveryLatestVersion": "Baixar versão mais recente",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir pasta de dados",
  "startup.recoveryQuit": "Sair",
  "startup.recoveryDiagnosticsSaved": "O arquivo de diagnóstico foi salvo.",
  "startup.recoveryActionFailed": "O Zopb não conseguiu fazer esta ação.",
} as const satisfies PartialTranslation<typeof source>;
