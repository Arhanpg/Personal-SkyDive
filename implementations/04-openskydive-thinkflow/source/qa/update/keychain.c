/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: qa/update/keychain.c
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: Security/Security.h, stdio.h, string.h
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Saves or reads one password in a keychain file, as the app's key store does, and never asks the person.
// Usage: keychain save|read <keychain file>
#include <Security/Security.h>
#include <stdio.h>
#include <string.h>

#ifndef BUILD
#define BUILD "none"
#endif

int main(int argc, char **argv) {
    if (argc != 3) return 2;
    static const char service[] = "openskydive-update-check", account[] = "KEY", secret[] = "not-a-key";
    SecKeychainRef keychain;
    SecKeychainSetUserInteractionAllowed(false);
    OSStatus status = SecKeychainOpen(argv[2], &keychain);
    if (status == errSecSuccess && strcmp(argv[1], "save") == 0) {
        status = SecKeychainAddGenericPassword(keychain, strlen(service), service, strlen(account), account,
                                               strlen(secret), secret, NULL);
    } else if (status == errSecSuccess) {
        UInt32 length = 0;
        void *found = NULL;
        status = SecKeychainFindGenericPassword(keychain, strlen(service), service, strlen(account), account,
                                                &length, &found, NULL);
        if (status == errSecSuccess && (length != strlen(secret) || memcmp(found, secret, length) != 0)) status = 1;
    }
    printf("%s: %s: %d\n", BUILD, argv[1], (int)status);
    return status == errSecSuccess ? 0 : 1;
}
