# Implementation Status — Real-World Football Expansion

Branch: `feature/real-world-football-expansion`

## Implemented in this branch

- Added `docs/REAL-WORLD-EXPANSION-SPEC.md` as the architecture and feature specification.
- Added `js/data-expansion.js` with detailed tactical positions, player attribute groups, staff skill catalog, award catalog, Indonesia/England/Italy/Spain/Germany league-pyramid metadata, and asset-source policy.
- Added `js/data-indonesia-tiers.js` with the 24 clubs explicitly listed in the 2026/27 Liga Nusantara regulation (tier 3).
- Added a historical Liga 4 import of 69 clubs from Jawa Timur and 26 clubs from Jawa Tengah for 2025/26. This is a two-province historical snapshot, not a complete nationwide or 2026/27 participant list.
- Added an original SVG generic trophy fallback.
- Moved sponsor selection out of new-career onboarding. A new career starts without a main sponsor; the manager receives in-game offers, signs a contract, and sponsor payments/bonuses enter the financial ledger only after signing.
- Added staff reputation, experience, personality and skill values; commercial and coaching skill/reputation now influence selected club effects.
- Added more specific formation slots and position-fit logic for CB/LCB/RCB, LB/RB/LWB/RWB, DMF/CMF/AMF, wingers, SS, CF and ST.
- Added player technical/mental/physical/goalkeeping attribute containers, natural fitness and position-familiarity data; development and decline can change attributes as well as overall rating.
- Replaced the fixed retirement cutoff with an age-weighted probabilistic retirement check and a retired-player archive.
- Added season awards for league champion, top scorer, player of the season and young player, plus a Hall of Fame UI.
- Added board-target bonuses and sponsor performance bonuses.
- Added a save migration path for older localStorage careers and surfaced localStorage save errors.
- Made Indonesia tiers 1–3 playable career starts: 18 Super League clubs, 18 Championship clubs and 24 Liga Nusantara clubs each receive generated squads and their own round-robin calendar.
- Added three-up/three-down movement between tiers 1–3 at season rollover. The user's active division uses its actual season table; adjacent divisions not being actively simulated use deterministic club-strength ranking to fill the movement slots.
- Added division-aware onboarding, competition labels, board promotion targets, broadcast income and prize money.
- Added automated Node smoke tests for all three playable tier career setups, a live Liga Nusantara matchday, persistent division membership, promotion/relegation in both directions, and the historical Liga 4 regional archive boundaries (69 Jatim + 26 Jateng, 2025/26). Latest workflow run passed.
- Explicitly classify Liga 4 clubs as tier 4 and block accidental career creation from the historical archive until season-specific regional stages and promotion rules are implemented.
- Updated the GitHub Pages workflow to publish the current `index.html`, `css/`, `js/` and `assets/` source directly instead of unzipping the repository snapshot. This prevents stale ZIP contents from being deployed after future code changes.

## Not yet complete — do not mistake the catalogs for a finished world database

1. Full current-season club rosters and licensed badges for every Indonesian tier/province are not complete.
2. Liga 4 2026/27 nationwide participant lists are not yet imported. The current 95-club import is explicitly limited to 2025/26 Jatim + Jateng.
3. England, Italy, Spain and Germany currently have pyramid metadata only. Full season-specific club lists, badges, player squads, rules, calendars and promotion/relegation still need importing.
4. Additional countries/leagues are specified but not yet populated as playable competitions.
5. Liga 4's 95-club snapshot (69 Jatim + 26 Jateng, season 2025/26) is data-only and is not yet a playable tier. A current-season nationwide import and provincial group/playoff rules are required before enabling it.
6. A/B/C reserve-team structures are specified but not yet wired into the match calendar, registration and promotion rules.
6. The lineup screen now has a responsive pitch-based editor with player selectors embedded in each position card, effective ratings, and an automatic-XI reset. Drag/drop remains a future enhancement; the selector controls are keyboard- and touch-friendly.
7. Award calculations currently cover a small core set. Fair play, assists/playmaker, goalkeeper, monthly, manager and continental awards still need dedicated statistics and selection criteria.
8. Staff skill effects are only partially connected. Each role needs its own weighted skill profile, workload and bounded effect model.
9. Real club badges and official trophy assets have not been bulk-imported. Unverified clubs use a fallback. Do not scrape Google Images and assume its results are licensed.
10. Automated smoke tests cover tier 1–3 career creation and tier movement, but a full browser/gameplay test pass has not yet been run. Verify sponsor negotiation, a full season, old-save migration and mobile layout before merging.

## Source snapshots

- Liga Nusantara 2026/27 official participant list (24 clubs), regulation Pasal 6: https://assets.ileague.id/uploads/files/regulasi-liga-nusantara-2026-27-20261218133156-0fiamd.pdf
- Liga 4 Jawa Timur 2025/26 participant list (69 clubs): https://suryakabar.com/2025/11/26/liga-4-kapal-api-piala-gubernur-jatim-2025-2026-diikuti-69-klub-ini-daftar-klub-pesertanya/
- Liga 4 Jawa Tengah 2025/26 regulation (26 clubs): https://pssijateng.com/wp-content/uploads/2025/12/REGULASI_LIGA-4-JATENG-2025-2026.pdf
- Wikimedia Commons logo licensing guidance: https://commons.wikimedia.org/wiki/Help:Vector_logos_tutorial/en

## Merge gate

Do not merge as a “complete real-world database” until the missing season/country imports, asset attribution audit, full calendar integration and automated tests are complete.