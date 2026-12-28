# Control-plane service boundary

**Planned runtime implementation:** Phase 13 (Spring Boot 4.2 + Java 25).

Phase 1 creates the Java module and compiles the typed contract mirrors. The service intentionally has no HTTP listener, authentication, device pairing, database or cloud deployment yet. Those belong to Phase 13 and must retain local desktop re-authorization.

The Spring Boot version is pinned in the root Gradle version catalog. The module uses the Java plugin only until its actual runtime endpoints are introduced.
