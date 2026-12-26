# File-level code audit — Opensky (batch 7)

**File covered:** `app/providers.js`.

The file was imported into `implementations/01-opensky/source/app/providers.js` before its explanatory-comment update. This report follows the module's actual implementation and the uploaded `test/provider-environment.test.js` test source. No provider API, desktop app, child process or test suite was executed.

## 12. `app/providers.js`

### Responsibility

This module manages provider configuration and credential selection. It does not make network requests or call model APIs. It decides which provider environment variables are retained, how saved encrypted keys compare to environment keys, which model IDs are acceptable, and how user preferences around review, voice and control sharing are normalized.

It imports:
- `languageCode` from `app/languages.js` for language preference normalization.
- `localModel` and `studioId` from `app/local-services.js` for local/Studio model validation.
- `normalizeBaseUrl` from `app/gateway-url.js` for custom gateway root matching.

### Implementation walkthrough

**Review and voice defaults**

- `reviewModes` is the fixed vocabulary `matters`, `all`, `never`.
- `reviewLevel(config)` returns the saved value only when it is in that vocabulary; otherwise it falls back to `matters`.
- `askLess(config)` is a legacy migration for configurations that saved `reviewMode: "all"` without an `asksLess` field. It changes the mode to `matters` and sets `asksLess: false`.
- `listensOnOpen(config,{voiceHere,direct})` disables auto-listen when voice is explicitly false. Otherwise an explicit `autoListen` preference takes precedence; if absent, listening starts only when voice is available and the session is not a direct/live conversation.

**Provider metadata and credential aliases**

- `names` maps provider IDs to display labels.
- `slots` maps provider aliases to the encrypted preference field. For example `openai` and `api` share `secret`; `google` and `gemini` share `geminiSecret`; `openrouter` and `routerlive` share `routerSecret`.
- `variables` maps each provider ID to its environment variable name. These maps deliberately contain aliases that share one stored secret or one environment variable.
- `liveModels` restricts Gemini Live and router live mode to the two configured model IDs per route.
- `sharesNames(id)` disables named-control sharing for Gemini Live and MiniCPM, where the source comments say named buttons can be ambiguous or clicking is unsupported.
- `defaults` records the provider model defaults, including API, OpenAI-compatible gateway, DeepSeek, OpenRouter, TrustedRouter, Gemini Live, Ollama and local vision services.

**Environment isolation**

- `takeProviderEnvironment(env)` creates a null-prototype result object.
- It copies only the environment variables named in the provider variable map plus `OPENSKY_CUSTOM_BASE_URL` and `OPENSKY_MODEL`.
- It then mutates the supplied environment object by deleting all known provider-variable names (case-insensitive) and every environment variable whose name ends in `_API_KEY`.
- The returned settings object is intended to be passed to the provider client. The stripped environment remains for child processes, browsers and launched applications, preventing helper applications from inheriting API credentials.

**Provider/model selection helpers**

- `availableKey(config,env)` preserves the legacy provider fallback order: Gemini, API, OpenRouter, Vercel, DeepSeek, TrustedRouter. A provider qualifies when its environment variable or saved slot exists.
- `modelSettings(config,env)` begins with the default model map, overrides Ollama with `config.model`, overrides the API model with `OPENSKY_MODEL`, then applies `config.models` last. Saved per-provider model selections therefore take precedence over the earlier API environment override.
- `customEnvRoot(env)` requires both custom API key and custom base URL, normalizes the base URL, and returns empty string when missing/invalid.
- `activeVariable(id,config,env)` selects an environment credential unless a user-entered saved key takes precedence. Custom gateway environment keys are active only when the saved custom root equals the normalized environment root.
- `forgetKey(config,slot)` removes one encrypted credential field and its corresponding `enteredKeys` marker while retaining other entered-key markers.
- `credentials(config,env)` returns only metadata: whether a saved value exists, which environment variable would be used, and the normalized custom base URL. It does not return credential contents.
- `readKey(id,config,storage,env)` resolves the active environment key first, otherwise decrypts the base64-stored secret through the supplied storage adapter. For custom gateways, the decrypted value is prefixed by the configured normalized base URL and is returned only when that prefix still matches.

**Model ID validation and settings persistence**

- `validModel(id,model)` rejects non-string values. Studio IDs are delegated to `studioId`; MiniCPM and the local `here` provider accept only their exact defaults; custom IDs must be non-empty after trimming, no more than 256 characters and contain no Unicode control characters; other provider IDs must match the restricted 1–160-character ASCII model grammar.
- `saveConfig(config,prefs,storage,env)` validates provider and model, verifies local Ollama model availability and Gemini Live model membership, normalizes a custom base URL, and detects a provider/custom-root change.
- It builds a new config with provider/model, slow mode, review mode, named-control sharing, ChatGPT-only local voice and service-tier settings, normalized language, a 3,000-character preferences field, onboarded state and auto-listen preference.
- If the provider or custom root changes while the previous review mode is `never`, it resets the review mode to `matters`.
- Changing an existing custom gateway root removes the previously stored custom key and disables named-control sharing and auto-listen.
- For credential-bearing providers, remove requests call `forgetKey`; supplied keys go through provider-prefix mismatch checks. Keys are encrypted with the provided OS/system storage adapter and stored as base64. If a saved key replaces an environment-selected key, the slot is added to `enteredKeys` so it wins on later reads.
- It refuses to save credentials when system encryption is unavailable or the chosen storage backend is `basic_text`. For non-custom providers, a usable env or saved key is required unless the user is removing the key. Removing without a replacement disables auto-listen.

**Remote model catalog filters**

- `hasCapability(list,name)` returns true only for an actual array containing the capability; strings with an `includes()` method are not accepted.
- `codexModels(data)` safely returns an empty list for non-array input. It filters hidden/non-image/invalid model entries, then maps model ID, audio capability, preferred/default status and selected service tiers. Audio-capable and preferred entries sort first.
- `routerModels(data)` filters OpenRouter models to valid IDs with image input and tools support, excludes IDs ending `:batch`, projects audio capability, and sorts audio first then ID.

### Code-review observations

1. **Environment isolation is destructive by design.** `takeProviderEnvironment` mutates the passed object, usually the app's environment object. Callers must capture the returned settings before expecting the inherited environment to be stripped. It removes all variables ending `_API_KEY`, including variables not in the provider map; only known keys are copied into its return object.
2. **Saved-key precedence is explicit and user-sensitive.** A saved key entered while an environment key is present gets an `enteredKeys` marker and takes precedence. A saved key without that marker yields to the environment value. Aliased providers share slots, so the precedence applies to the shared secret field.
3. **Custom gateway keys are root-bound.** An env key is only active for the matching normalized root; a saved key is checked against the root prefix again when read. Changing an existing custom gateway root clears its stored credential and disables control sharing/auto-listen.
4. **Secret metadata remains separate from secret values.** `credentials()` reports saved/env status, not the API key. Actual decryption happens only in `readKey()`.
5. **The encryption requirement fails closed.** The module refuses credential persistence if system encryption is unavailable or the active backend is `basic_text`. Provider key prefix checks catch common wrong-provider formats but do not prove that the key is valid at the remote service.
6. **Potential input-shape weakness:** `saveConfig()` calls `prefs.preferences.slice(0,3000)` without locally checking that `preferences` is a string. The Settings/UI caller may guarantee this; direct callers with missing/non-string values will throw. Verify the call site and its input schema before treating this as user-reachable.
7. **Model precedence needs to be understood by operators:** `modelSettings()` writes `OPENSKY_MODEL` into the API model setting, but the final `...config.models` spread can override it. A saved model for `api` therefore wins over the environment override.
8. **Remote catalog robustness differs:** `codexModels()` explicitly guards that its argument is an array; `routerModels()` calls `.filter()` without the same guard. A malformed/non-array catalog response would throw rather than return an empty list. Verify its caller's response validation.
9. **Custom model IDs intentionally accept a broader character set** than standard provider IDs, excluding control characters while allowing characters used by organization/model routing names.
10. **Auto-listen and review defaults are security-sensitive preferences.** Provider/root changes override a previous `never` review choice, and removal of a credential disables auto-listen. These state transitions should remain covered by tests.

### Related test source inspected

`test/provider-environment.test.js` covers synthetic environment extraction, Gemini-first fallback order, API model override, environment key resolution, custom-root matching, credentials metadata not containing secret values, child-process environment minimization, saved-entered key precedence, provider aliases sharing secret slots, removing saved keys and falling back to env, and custom gateway key/root binding. The suite uses synthetic credential strings and injected storage/process dependencies. It was read as source but not executed.

## Batch conclusion

- The source file is present at `implementations/01-opensky/source/app/providers.js`.
- Implementation-specific comments were added to its config helpers, provider selection and model catalog functions.
- The tests referenced above were inspected but not run.
- No provider API, secret storage operation or external process was used.
- The next files should follow the provider-review call chain into `app/controls/cost.js` and `app/controls/guard.js`, including the decision about which actions require human approval.
