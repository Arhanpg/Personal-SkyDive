package io.personal.skydive.controlplane.contracts;

import java.util.Arrays;
import java.util.UUID;

/** Dependency-free smoke tests for the Java contract mirror. */
public final class ContractMirrorSmokeTest {
    private ContractMirrorSmokeTest() {}

    public static void main(String[] args) {
        require("1.0.0".equals(Contracts.VERSION), "contract version mismatch");

        var statuses = Arrays.asList(Contracts.ActionStatus.values());
        require(statuses.size() == 7, "unexpected number of action statuses");
        require(statuses.get(0).wireValue().equals("accepted"), "accepted wire value mismatch");
        require(statuses.get(4).wireValue().equals("timed_out"), "timed_out wire value mismatch");
        require(statuses.get(6).wireValue().equals("uncertain"), "uncertain wire value mismatch");

        require(Contracts.ErrorCode.values().length == 15, "unexpected number of error codes");
        require(Contracts.ErrorCode.STALE_OBSERVATION.name().equals("STALE_OBSERVATION"),
            "stale observation error code mismatch");

        var target = new Contracts.TargetIdentity("window", "process:1234", 1234, "start:abc");
        var request = new Contracts.SessionRequest(
            Contracts.VERSION, UUID.randomUUID(), "Inspect this window",
            Contracts.SessionMode.OBSERVE, target, Arrays.asList("screen.read"), UUID.randomUUID(), "en"
        );
        require(request.mode() == Contracts.SessionMode.OBSERVE, "session request mode mismatch");
        require(request.target().processId() == 1234, "target identity mismatch");
    }

    private static void require(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
    }
}
