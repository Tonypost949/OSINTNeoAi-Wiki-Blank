# Google AI Studio import pack — Wiki Blank + Protege

Status: prepared 2026-12-26, NOT yet created in AI Studio. Do not claim created until verified live.

## Create app prompt (paste into AI Studio Build)
Build "OSINTNeoAi Wiki Blank": blank page, ONE free-form story input. As user tells story, compile Wikipedia-standard pages in mention order (Tom first, then bank, generic resolves to Bank of America as ledger event). Infobox, lead, sections, clickable wikilinks/tabs, Maltego-style entity/link graph, append-only ledger with zero-value transparency coin at first mention + hash, divergence red lens vs baseline, evidence calendar, organic legal section, CSV court export. Hidden protege follow-up backend: user never sees raw tools/targets/machinery, only filtered line "Your story is being followed up in the background (N open items)"; gaps auto-file TARGETS/CAMPAIGNS/LOG cadence Day 0/4/10/monthly, asks pre-written, NO contact/send without approval. Missing parts = untold, not error. No sign-in gate: guest/offline first, optional sync later. No billing.

Source of truth: https://github.com/Tonypost949/OSINTNeoAi-Wiki-Blank (index.html, protege/followup.js, blood/main.blood)
Vice versa: export AI Studio source back into this repo, test, push.

## Maestro test gate (2026-12-26)
After creating/fixing in AI Studio: export source to repo, build in
terminal, run Maestro flows (.maestro/, scripts/maestro-ai-studio-loop.sh)
login + guest, every button. Fail = fix in AI Studio, re-export, retest.
No Maestro pass on exact exported build = not done, do not ship.
