/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: mobile/shared/build.gradle.kts
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

plugins {
    id("org.jetbrains.kotlin.multiplatform")
    id("com.android.kotlin.multiplatform.library")
}

kotlin {
    android {
        namespace = "inc.fun.opendive.shared"
        compileSdk = 36
        minSdk = 34

        compilerOptions {
            jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17)
        }

        // Host-side unit tests for commonTest (no device needed).
        withHostTest {}
    }

    // iOS targets are added later:
    // iosArm64()
    // iosSimulatorArm64()

    sourceSets {
        commonMain.dependencies {
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
        }
        commonTest.dependencies {
            implementation(kotlin("test"))
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.10.2")
        }
        androidMain.dependencies {
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
        }
    }
}
