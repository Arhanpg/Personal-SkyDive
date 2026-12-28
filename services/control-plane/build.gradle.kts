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
