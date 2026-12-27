/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/main/kotlin/inc/fun/opendive/StartWidget.kt
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: types/classes: StartWidget; callables: sessionCompleted, takeOffer, requestPin, refresh, startIntent, views, onUpdate
 * Imports/dependencies detected: android.app.PendingIntent, android.appwidget.AppWidgetManager, android.appwidget.AppWidgetProvider, android.content.ComponentName, android.content.Context, android.content.Intent, android.content.SharedPreferences, android.util.Log, android.view.View, android.widget.RemoteViews
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.util.Log
import android.view.View
import android.widget.RemoteViews

class StartWidget : AppWidgetProvider() {
    companion object {
        // Absent until a session completes, true until the next visit, then false for good.
        private const val OFFER = "widget_offer"

        internal fun sessionCompleted(context: Context) {
            val setup = context.getSharedPreferences("setup", Context.MODE_PRIVATE)
            if (!setup.contains(OFFER)) setup.edit().putBoolean(OFFER, true).apply()
        }

        internal fun takeOffer(context: Context, setup: SharedPreferences): Boolean {
            if (!setup.getBoolean(OFFER, false)) return false
            setup.edit().putBoolean(OFFER, false).apply()
            val manager = AppWidgetManager.getInstance(context)
            return manager.isRequestPinAppWidgetSupported &&
                manager.getAppWidgetIds(ComponentName(context, StartWidget::class.java)).isEmpty()
        }

        internal fun requestPin(context: Context, setup: SharedPreferences): Boolean {
            setup.edit().putBoolean(OFFER, false).apply()
            val manager = AppWidgetManager.getInstance(context)
            return manager.isRequestPinAppWidgetSupported &&
                manager.requestPinAppWidget(ComponentName(context, StartWidget::class.java), null, null)
        }

        internal fun refresh(context: Context) {
            try {
                val provider = ComponentName(context, StartWidget::class.java)
                AppWidgetManager.getInstance(context).updateAppWidget(provider, views(context))
            } catch (e: RuntimeException) {
                // The launcher must never prevent a session from starting or stopping.
                Log.w("Opendive", "Could not update the home screen widget", e)
            }
        }

        internal fun startIntent(context: Context): PendingIntent {
            val start = Intent().setClassName(context, "${context.packageName}.WidgetStart")
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            return PendingIntent.getActivity(context, 0, start, PendingIntent.FLAG_IMMUTABLE)
        }

        internal fun views(context: Context, live: Boolean = SkydiveForeground.active != null): RemoteViews {
            val tap = if (live) null else startIntent(context)
            return RemoteViews(context.packageName, R.layout.start_widget).apply {
                // The launcher can reuse the same view. Hide the whole button and clear its action.
                setViewVisibility(R.id.widget_start, if (live) View.INVISIBLE else View.VISIBLE)
                setContentDescription(R.id.widget_start, if (live) null else context.getString(R.string.widget_name))
                setOnClickPendingIntent(R.id.widget_start, tap)
            }
        }
    }

    override fun onUpdate(context: Context, manager: AppWidgetManager, ids: IntArray) {
        manager.updateAppWidget(ids, views(context))
    }
}
