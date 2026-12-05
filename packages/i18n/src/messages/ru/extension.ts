import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.home.settings": "Настройки",
  "extension.browser.shareTabs": "Делиться вкладками браузера",
  "extension.browser.shareTabsDescription":
    "Разрешает агентам видеть заголовки открытых вкладок и адреса страниц без параметров запроса и спрашивать перед использованием вкладки.",
  "extension.signIn.withApp": "Отправить в мои приложения Zopb",
  "extension.signIn.appDescription": "Мы отправим запрос на вход в Zopb на вашем компьютере и телефоне.",
  "extension.signIn.email": "Эл. почта",
  "extension.signIn.approveTitle": "Подтвердите на устройстве",
  "extension.signIn.approveBody": "Откройте Zopb на одном из своих устройств и выберите это число.",
  "extension.signIn.number": "Число {value}",
  "extension.signIn.deniedTitle": "Запрос отклонён",
  "extension.signIn.deniedBody": "Кто-то отклонил его в приложении Zopb. Никто не вошёл.",
  "extension.signIn.blockedTitle": "Неверное число",
  "extension.signIn.blockedBody": "Кто-то выбрал другое число в приложении Zopb. Никто не вошёл.",
  "extension.signIn.expiredTitle": "Срок запроса истёк",
  "extension.signIn.expiredBody": "Никто не ответил за 5 минут. Никто не вошёл.",
  "extension.signIn.rateLimited": "Слишком много запросов на вход. Повторите через {minutes} мин.",
} as const satisfies PartialTranslation<typeof source>;
