# Maestro × Google AI Studio — export/test loop (Tony, 2026-12-26)

Maestro does not run inside AI Studio's preview iframe. It runs in a
terminal against the EXPORTED build — that is the point: shipped =
tested, exact source. Same loop every app, every terminal
(VM, djdrop/Kali, Sam/Revel/A16 where Maestro can drive the device).

## The loop
1. Build/fix in Google AI Studio (preview button-test there too).
2. Export source from AI Studio -> this repo (GitHub). Never rebuild
   from a different local copy and call it the AI Studio build
   (Neo Radio v5.1 guest half-working failure, 2026-12-26).
3. Terminal: build web/APK from the exported source.
4. Terminal: `scripts/maestro-ai-studio-loop.sh` (web) and/or
   `APP_ID=<package> maestro test .maestro/<app>-guest.yaml` (Android,
   emulator or real device over adb).
5. Login flow AND guest flow both pass. Every failed button gets a
   Maestro line before the fix, so it can never silently break again.
6. Fail -> fix in AI Studio -> back to 2. Pass -> ship that exact
   build, post proof (Maestro output) to sheet. No proof = not done.

## Flows here
- `.maestro/wiki-blank-web.yaml` — guest, Tom sample, protege line only
- `.maestro/wiki-blank-android.yaml` — Android export template
- `.maestro/neo-radio-guest.yaml` — radio regression starter
  (guest entry, no "token is invalid", PLAY->PAUSE)

## Honest state 2026-12-26
Flows written + YAML-validated. Loop script fail-closed verified:
Maestro not yet on VM PATH -> exit 2 "NOT a pass", no fake green.
Install (all devices) running as separate task; re-run loop after.
