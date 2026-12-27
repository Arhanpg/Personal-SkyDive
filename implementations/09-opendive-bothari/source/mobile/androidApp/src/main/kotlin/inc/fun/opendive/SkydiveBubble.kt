/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/androidApp/src/main/kotlin/inc/fun/opendive/SkydiveBubble.kt
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: types/classes: SkydiveBubble; callables: SkydiveBubble, fit, onDraw
 * Imports/dependencies detected: android.graphics.Canvas, android.graphics.Paint, android.graphics.Typeface, android.graphics.drawable.ShapeDrawable, android.graphics.drawable.shapes.RectShape, android.graphics.drawable.shapes.Shape, kotlin.math.roundToInt
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

package inc.`fun`.opendive

import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Typeface
import android.graphics.drawable.ShapeDrawable
import android.graphics.drawable.shapes.RectShape
import android.graphics.drawable.shapes.Shape
import kotlin.math.roundToInt

/** Shared by the live messages and the captions painted onto the annotation layer. */
internal class SkydiveBubble(density: Float, text: Paint) : ShapeDrawable(RectShape()) {
    companion object {
        const val TEXT_SIZE = 17f
        val typeface: Typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
    }

    // Keep the 12 x 8 dp inset as a minimum and scale it with larger rendered type.
    private val unit = maxOf(density, text.textSize / TEXT_SIZE)
    val side = (12 * unit).roundToInt()
    // Android adds line spacing only between baselines. Split the remaining leading
    // between the top and bottom to keep the same 19:17 line height for one line too.
    val lineGap = (text.textSize * 19 / TEXT_SIZE).roundToInt() - text.getFontMetricsInt(null)
    private val vertical = (8 * unit).roundToInt()
    val top = vertical + Math.floorDiv(lineGap, 2)
    val bottom = 2 * vertical + lineGap - top
    var cornerRadius = 0f
        private set
    private val outline = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeWidth = 1f
        color = 0x26ffffff
    }

    init {
        paint.color = 0xf5111111.toInt()
        paint.setShadowLayer(8 * density, 0f, 4 * density, 0x40000000)
        setPadding(side, top, side, bottom)
    }

    fun fit(lines: Int, height: Int) {
        cornerRadius = if (lines == 1) height / 2f else minOf(24 * unit, height / 3f)
    }

    override fun onDraw(shape: Shape, canvas: Canvas, paint: Paint) {
        canvas.drawRoundRect(0f, 0f, shape.width, shape.height, cornerRadius, cornerRadius, paint)
        // The one-pixel stroke sits outside the fill and doesn't change text layout.
        val r = cornerRadius + .5f
        canvas.drawRoundRect(-.5f, -.5f, shape.width + .5f, shape.height + .5f, r, r, outline)
    }
}
