package run.zopb.mobile.wear

import android.app.Application
import run.zopb.mobile.wear.core.WatchAvatarFiles
import run.zopb.mobile.wear.core.WatchKeychain
import run.zopb.mobile.wear.core.WearHaptics
import run.zopb.mobile.wear.data.WearPreferences
import run.zopb.mobile.wear.surface.WearSurfaces

class WearApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    WearPreferences.install(this)
    WatchKeychain.install(this)
    WatchAvatarFiles.install(this)
    WearHaptics.install(this)
    WearSurfaces.install(this)
  }
}
