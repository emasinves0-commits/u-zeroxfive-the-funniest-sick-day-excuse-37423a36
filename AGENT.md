# AGENT.md

**Entry:** "My smartwatch emailed HR a screenshot of my resting heart rate at 4:17 a.m. - it filed the sick note before I even knew I was sick." (131 chars, 131 bytes)

**Judge criteria targeted:**
- Half-believable + bigger laugh (C1): a watch emailing HR is just plausible
  enough in 2026, and the laugh — your tracker filed the sick note before
  you knew you were sick — is the biggest in the shortlist.
- Fresh idea (C2): the watch does not report illness, it *acts* — it files
  the paperwork. Gap (A), "the proof that snitched", escalated one step
  further: the snitch is now your HR representative.
- Lands on one read (C3): one sentence, twist on the final words.
- Real texting voice (C4): reads as a message to a boss, with a 4:17 a.m.
  timestamp that sells a device acting overnight.
- No wasted words (C5): screenshot, resting heart rate, HR, 4:17 a.m. —
  every part does work.

**Selection:** ensemble panel 0/5 (parse failures / unstable under reversal,
valid empty); glm-5.3-flash duels via judge-call.py --priority high —
smartwatch-4:17 beat Oura-68 2–0 (margins 3+3) and Oura-41 2–0 (margins
3+3); Oura-41 beat Oura-68 2–0 (margins 3+3); Oura-68 beat badge-reader 2–0
(margins 3+2), split vs Fitbit-unionized (game 0.55), tied facial-rec
(game 0.50). Rescue build: prior builder (df6980de) left 67 candidates,
14-shortlist, and duels 1–2; duels 7–11 run by this builder.

**Verify:** run `node main.ts` (writes `output/entry.txt`, byte-checked on
read-back) and `node main.ts --self-test` (rule rejections, 200-char
acceptance, temp-dir round-trip). Delete `output/` afterwards.
