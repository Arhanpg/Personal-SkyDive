plugins {
    java
}

java {
    toolchain {
        languageVersion = JavaLanguageVersion.of(25)
    }
}

tasks.register<JavaExec>("contractMirrorTest") {
    group = "verification"
    description = "Runs dependency-free smoke tests for the Java contract mirrors."
    dependsOn(tasks.testClasses)
    classpath = sourceSets.test.get().runtimeClasspath
    mainClass.set("io.personal.skydive.controlplane.contracts.ContractMirrorSmokeTest")
}

tasks.named("check") {
    dependsOn("contractMirrorTest")
}

// Phase 1 intentionally avoids a JUnit dependency. The dependency-free
// contractMirrorTest task performs executable assertions and is required by check.
tasks.named<Test>("test") {
    enabled = false
    description = "Disabled until a test framework is introduced with the Phase 13 service runtime."
}
