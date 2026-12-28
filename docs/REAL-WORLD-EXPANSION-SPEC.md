# Manajer Garuda — Real-World Expansion Specification

Status: approved feature direction; implementation is staged. This document is the source of truth for the expansion branch.

## Product direction

Evolve Manajer Garuda into a season-aware football management simulator with a configurable multi-country league pyramid, persistent club/career data, deeper squad and staff systems, and a complete competition/award lifecycle. Preserve the existing vanilla JS match engine until parity tests prove a migration is safe.

## Non-negotiable architecture rules

1. Separate canonical/master football data from mutable career simulation data.
2. Every competition, club membership, rule, registration window, promotion/relegation rule and roster constraint is season-scoped.
3. A career owns its own player development, contracts, injuries, finances, staff, results and history. One career must never mutate another.
4. Use stable IDs (UUID/slug), not display names, as foreign keys.
5. Prefer archive/retire/inactive statuses over destructive deletion when records have match, contract, transfer or award history.
6. Store monetary values as integer minor units (IDR integer rupiah; other currencies with explicit currency code), never floating-point money.
7. All game-changing actions are validated server-side once cloud careers are introduced. Client localStorage is a cache/offline save, not the source of truth.
8. Make the season and ruleset explicit. Do not assume today's real-world roster is valid for a past/future career season.

## 1. Competition database and league pyramids

### Indonesia

Model the Indonesian pyramid as a configurable federation competition structure rather than hard-coded league names:
- Tier 1: Super League / top division (display name is season-configurable; preserve historical competition names).
- Tier 2: Championship / second division (season-configurable branding).
- Tier 3: Liga Nusantara / third-tier national or regional competition as defined by the relevant PSSI season regulations.
- Tier 4: Liga 4, with provincial/regional groups and national/regional phases as defined by the season regulations.

Important: Liga 4 and lower regional competitions can contain a very large and changing set of clubs. Do not claim a complete club list without selecting a season and validating all provincial federation participants. Build a data-import pipeline with source, season, region, verification date and confidence fields. Support clubs entering/exiting the pyramid, merger, rename, relocation, promotion and relegation.

### England
Minimum playable tiers:
1. Premier League
2. EFL Championship
3. EFL League One
4. EFL League Two

Optional tier 5: National League. Model promotion/relegation and playoff places as ruleset data.

### Italy
Minimum playable tiers:
1. Serie A
2. Serie B
3. Serie C (Girone A/B/C)
4. Serie D (regional/interregional groups)

### Spain
Minimum playable tiers:
1. Primera División / LaLiga
2. Segunda División
3. Primera Federación
4. Segunda Federación
5. Tercera Federación (optional regional depth)

### Germany
Minimum playable tiers:
1. Bundesliga
2. 2. Bundesliga
3. 3. Liga
4. Regionalliga (Nord, Nordost, West, Südwest, Bayern)

### Additional leagues and competitions
Make countries, confederations and competition families data-driven. Add a curated set of other top leagues (for example France, Netherlands, Portugal, Belgium, Japan, South Korea, Australia, Saudi Arabia and other ASEAN leagues) without making every lower regional tier mandatory at launch.

Competition types:
- League, domestic cup, league cup, super cup, continental club competition, international club tournament, national team tournament, friendly and reserve/youth league.
- Each competition has season, country, tier, format, groups, points rules, tie-breakers, fixture rules, registration rules, qualification slots, promotion/relegation links, prize money, trophy asset and historical winners.
- Support round-robin, groups + knockout, straight knockout, two-legged ties, playoffs and split-stage formats.
- Calendar generator must avoid impossible fixture congestion and respect configurable registration windows and international breaks.

## 2. Clubs, badges, kits, stadiums and history

Club master fields: id, canonical name, short name, country, federation, founded year, city, stadium, capacity, colors, badge asset, website, status, aliases and source citations.

Season club profile: competition entries, tier/group, reputation, finances baseline, facilities, youth rating, training rating, board expectations, squad registration rules and season-specific name/branding.

Assets:
- Prefer club-provided official media or Wikimedia Commons files with explicit license metadata.
- Store original asset URL, creator, license, attribution, retrieval date and local path.
- Use a neutral generated monogram/crest fallback if no reusable badge is available.
- Do not scrape Google Images thumbnails or treat search results as licenses.
- SVGs must be genuine vector artwork or cleanly recreated original vector shapes. Do not simply rename a PNG/JPG to .svg or auto-trace copyrighted artwork and call it cleared.

## 3. Player model and development

Expand position taxonomy to support both familiar UI labels and normalized tactical roles:
- Goalkeeper: GK.
- Centre backs: CB, LCB, RCB, SW.
- Fullbacks/wingbacks: LB, RB, LWB, RWB.
- Defensive midfield: DMF, Anchor, Half Back, Regista.
- Central midfield: CMF, Box-to-Box, Deep-Lying Playmaker, Mezzala, Ball-Winner.
- Wide midfield: LM, RM, LMF, RMF.
- Attacking midfield: AMF, SS, Trequartista, Shadow Striker.
- Wingers/inside forwards: LW, RW, LWF, RWF.
- Forwards: ST, CF, Poacher, Target Forward, Pressing Forward, Complete Forward.

A player can have primary position, secondary positions and per-position familiarity (0–100). Separate position from role and tactical duty.

Player attributes:
- Technical: finishing, first touch, passing, crossing, dribbling, heading, tackling, marking, long shots, set pieces, technique, weak foot.
- Mental: decisions, vision, composure, anticipation, positioning, off-ball, teamwork, leadership, work rate, aggression, concentration.
- Physical: pace, acceleration, stamina, strength, balance, agility, jumping, natural fitness.
- Goalkeeping: reflexes, handling, one-on-ones, command of area, aerial reach, kicking, distribution.
- Hidden/personality: professionalism, ambition, consistency, injury proneness, adaptability, pressure, loyalty, temperament.
- Overall rating is derived/configurable by position and role; do not store a single rating as the only truth.

Development factors: age curve, potential, coaching quality, facilities, training plan, match minutes, form, morale, mentoring, injuries, professionalism and workload. Potential is a range/ceiling, not guaranteed growth. Attribute growth and decline should be gradual, capped and explainable.

Player lifecycle:
- Youth intake, scouting, academy, loans, registration, contracts, transfers, free agents, injuries, suspensions, international duty, retirement and post-career records.
- Retirement age should be randomized with an age- and fitness-weighted probability curve, not a fixed age. Use a small chance at younger ages and increasing probability as age/natural fitness declines. Allow rare early retirement due to severe injury or personal choice.
- Retired players remain in history, records and award archives; never hard-delete.

Player name generation:
- Names can be fictional/randomly generated, with country-aware first/last-name pools and collision checks.
- Real players are a separately sourced dataset; do not mix invented names with real-player identity records.

## 4. A/B/C and reserve team structure

Represent a club as a parent organization with multiple squads:
- First Team (A)
- Reserve/B Team
- C Team (optional)
- U-23/U-21/U-19 and youth teams
- Women’s team as an optional future squad category

Each squad has its own roster, staff, fixtures, competition entries, training schedule and registration constraints. Squad membership is career-scoped and time-bounded. A player can move between eligible squads, subject to age, match registration, foreign-player and competition rules.

Rules:
- Prevent a reserve team from playing in the same division as its senior team where federation rules prohibit it.
- A reserve team cannot gain promotion beyond the configured ceiling imposed by its senior club.
- Cup eligibility and player appearances must be tracked.
- Promotion/relegation applies to eligible squads, not blindly to the parent club.
- Shared facilities and club finances can be inherited from the parent club, while squad budgets remain separately configurable.

## 5. Tactical lineup and matchday UI

Redesign the lineup editor around a real pitch with responsive drag/drop and a clear 11-player starting XI plus bench.
- Formation presets (4-3-3, 4-2-3-1, 4-4-2, 3-4-3, 3-5-2, 4-1-4-1, 4-3-1-2, etc.).
- Position slots show GK, CB/LCB/RCB, LB/RB/LWB/RWB, DMF, CMF, AMF, LMF/RMF, LW/RW/LWF/RWF, SS, CF and ST as appropriate.
- Validate one goalkeeper, exactly 11 starters, no duplicate player, eligible squad/competition, suspension and injury status.
- Show player role familiarity, condition, sharpness, morale, fatigue, match fitness and availability.
- Bench size and substitution rules come from the active competition ruleset.
- Tactics: mentality, width, line height, pressing intensity, tempo, passing directness, transition, defensive line, offside trap, counter-press and set-piece assignments.
- Provide accessible keyboard controls and a non-drag alternative for mobile.

## 6. Staff and manager attributes

Staff have role-specific skill ratings (0–100), reputation, experience, wage, contract, personality, preferred style, nationality, age and career history.

Roles include head coach, assistant manager, attacking coach, defensive coach, goalkeeper coach, fitness coach, youth coach, set-piece coach, sporting director, technical director, chief scout, scout, analyst, physio, head of medical, team manager and commercial director.

Skill examples:
- Coaching: attacking, defending, technical, tactical, mental, fitness, goalkeeping, youth development.
- Recruitment: judging player ability, judging potential, scouting knowledge, negotiation, data analysis.
- Medical: physiotherapy, sports science, injury prevention, rehabilitation.
- Management: leadership, motivation, discipline, man management, adaptability, negotiation.
- Commercial: sponsorship sales, marketing, fan engagement, partnership management.

Effects must be bounded, explainable and role-specific:
- Coaches improve relevant training and match preparation.
- Scouts improve scouting accuracy and reduce uncertainty.
- Medical staff reduce injury risk/recovery time within reasonable limits.
- Sporting/commercial staff improve recruitment efficiency, sponsor quality, merchandising and commercial revenue.
- Staff reputation improves candidate quality and negotiation attraction, not a direct unlimited money multiplier.
- Staff synergy, workload and facility quality matter. Avoid stacking bonuses without caps.

Managers have attributes, reputation, tactical style, licenses, experience, preferred formations, man-management, adaptability and job history. Board confidence and job offers use performance against expectations, club finances, reputation and competition context.

## 7. Sponsors and board objectives

Do not put sponsor setup in the initial club creation/onboarding flow. Sponsorship is an in-game commercial activity handled by the manager/commercial staff.

In-game sponsorship lifecycle:
- Board/commercial director introduces offers during appropriate windows.
- Sponsor profile, category, duration, fixed payment, performance bonus, appearance bonus, competition clause, reputation requirement and exclusivity.
- Manager can negotiate amount, duration, bonus structure and objectives.
- Contracts are signed, active, fulfilled, renegotiated or terminated.
- Revenue is posted to the financial ledger only when earned/paid.
- Sponsorship targets can include league position, promotion, cup rounds, attendance, continental qualification and youth development.
- Missing objectives may reduce bonuses or affect renewal; avoid arbitrary instant penalties.

Board objectives:
- League position, promotion/relegation avoidance, cup progress, youth minutes, financial stability, wage budget, club reputation and rivalry matches.
- Each objective has priority, deadline, reward, confidence impact and completion state.
- Bonuses can be paid for exceeding targets; reward amount is tied to club finances and board policy.
- Board confidence evolves over time rather than from one isolated result.

## 8. Awards and honors

Awards are competition- and season-scoped, with nominees, winner, runner-up, shortlist, selection criteria, award date and historical archive.

Club awards:
- League champion, domestic cup winner, continental champion, fair play team, best academy, best managed club, best defense, best attack, most improved club and season team of the year.

Player awards:
- Ballon d'Or / world player of the year (only if configured/licensed naming is acceptable; alternatively create a fictional global award).
- Player of the Season, Young Player of the Season, Golden Boot/top scorer, Golden Glove, Playmaker/most assists, Defender of the Season, Midfielder of the Season, Goalkeeper of the Season, Fans' Player, Goal of the Season and Team of the Year.
- Competition-specific MVP and top scorer.
- Monthly Player/Manager of the Month.

Manager/staff awards:
- Manager of the Season, Manager of the Month, Coach of the Year, Scout of the Year and Sporting Director of the Year.

Selection inputs: appearances, minutes, goals, assists, clean sheets, xG contribution, match ratings, consistency, fair-play record, team performance and award-specific weighting. Prevent duplicate or impossible winners and archive results permanently.

## 9. Trophies and visual assets

Each competition links to a trophy asset record with:
- asset id, competition id, season, SVG path, preview path, creator/source, license, attribution and retrieval timestamp.
- Use original SVG illustrations or assets explicitly licensed for reuse.
- For recognizable official trophies, use a licensed Wikimedia Commons vector where available; otherwise create an original generic cup silhouette and label it as an in-game representation.
- Optimize SVGs (viewBox, accessible title, no embedded raster, no unnecessary metadata) and provide PNG fallback only where required.
- Trophy cabinet shows current season and historical winners.

## 10. Transfers, contracts and football-world simulation

Add negotiation states, player/agent demands, club interest, bids, counteroffers, medical, work permit/registration checks, contract clauses, installments, sell-on clauses, loan fees, wage contribution and release clauses.

AI clubs should have transfer budgets, squad needs, age/position targets, reputation, wage limits, scouting confidence and tactical preferences. Use transfer windows and financial constraints. Add competition registration deadlines and foreign/homegrown quotas as season rules.

World simulation should process dates, not just matchday counts:
- Daily/weekly training and recovery.
- Monthly payroll, recurring costs and revenue.
- Contract expiry warnings.
- Transfer window activity.
- Youth development and scouting.
- Injury/suspension timelines.
- Retirement and career events.
- Fixture congestion and rest days.
Every scheduled event must be idempotent so loading/retrying a save cannot double-charge wages or duplicate events.

## 11. CRUD, roles and auditability

Admin CRUD:
- Countries, federations, competitions, seasons, rulesets, clubs, stadiums, players, staff, assets, awards, sponsors and data sources.
- Validate foreign keys and historical dependencies.
- Use soft deletion and audit log for master data.
- Bulk CSV/JSON import with preview, duplicate detection, field validation and rollback.

Career CRUD:
- Create/select/archive career, save/load, backup/restore, cloud sync.
- Career mutations use transactions and optimistic concurrency/version checks.

Roles:
- Public user: read published master data and operate owned careers.
- Admin: manage master data and data imports.
- Editor/data steward: curate source records and assets.
- No user may read or mutate another user's career.
- Enforce database row-level security and server-side authorization.

Suggested core entities:
- country, federation, competition, competition_season, competition_stage, competition_group, competition_rule, promotion_relegation_rule, club, club_season, stadium, club_squad, squad_membership, player, player_season_profile, player_attribute, staff, staff_season_profile, staff_assignment, manager, manager_career, career, career_club, career_squad, career_player, career_player_attribute, contract, transfer, fixture, match, match_event, standings_snapshot, finance_account, finance_transaction, sponsor, sponsor_offer, sponsor_contract, board_objective, award, award_nomination, award_winner, trophy_asset, media_asset, data_source, audit_log.

## 12. Data ingestion and source policy

For every imported record store:
- source_name, source_url, source_type (official/open dataset/community/manual), retrieved_at, season, license/terms, attribution, verification_status and notes.
- Prefer official league/federation data for season participants and rules.
- Use Wikidata/Wikimedia Commons and clearly licensed open datasets for metadata and reusable images.
- Wikipedia can help discover candidates and references, but should not be treated as a blanket license for photos/logos or as the sole authoritative source.
- Build import adapters and validation reports; never silently overwrite manually verified data.
- Distinguish real-world factual data from fictional generated player names and ratings.
- Include a fallback crest and generated names for missing/unlicensed data.

## 13. Quality gates before public beta

- Unit tests for calendar, promotion/relegation, finances, retirement probabilities, player development, awards and lineup validation.
- Integration tests for career isolation, cloud save, transfers, contract expiry and sponsor payment.
- Simulation tests across multiple full seasons and multiple leagues.
- Invariants: no duplicate player registration where prohibited, no negative cash unless overdraft rules allow it, no double payroll, no invalid squad promotions, no award winner without eligibility.
- Save migration tests from every released save schema.
- Accessibility and mobile lineup tests.
- Asset/license audit and data provenance report.
- Performance test with thousands of clubs/players and multiple simulated seasons.

## Delivery order

P0 — Preserve engine; add tests, season-aware master-data model, career/master separation, lineup validation, save versioning and reliable calendar/economy processing.

P1 — Import Indonesia and four European league pyramids by season; add club/squad hierarchy, player positions/attributes/development/retirement, staff skills/reputation, trophies and awards.

P2 — Transfer AI, board objectives and bonuses, in-game sponsor negotiation, commercial staff effects, reserve squads and expanded competitions.

P3 — Cloud persistence, authentication, admin CRUD, data import tooling, security/RLS, monitoring and public beta.

Do not represent all lower-tier club data as complete until each federation's season participant list has been imported and verified.
