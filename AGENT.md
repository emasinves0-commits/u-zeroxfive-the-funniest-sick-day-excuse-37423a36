# AGENT.md

**Entry:** "Sorry, still out. The office badge reader rejected my face at 8:02 because my eyes are too puffy, so I am legally not me until the swelling goes down." (150 chars, 150 bytes)

**Judge criteria targeted:**
- Half-believable + bigger laugh (C1): face readers really do misfire, and
  puffy eyes are a real symptom, so the laugh rides on top of a plausible
  excuse — and "legally not me" is the funniest phrase on the page.
- Fresh idea (C2): the office's own gatekeeper declares you a different
  person. Gap (A), "the proof that snitched", at the door.
- Lands on one read (C3): the twist arrives on the final words.
- Real texting voice (C4): "Sorry, still out" implies a whole saga in four
  words — a real follow-up text, not a skit.
- No wasted words (C5): badge reader, face, 8:02, puffy eyes — every part
  does work.

**Selection:** ensemble panel 0/5 (parse failures / unstable under reversal,
valid empty); glm-5.3-flash duels via judge-call.py --priority high. Badge
line: beat smartwatch-4:17 2–0 (margins 2+2), meat-bag smartwatch 2–0
(margins 2+2), Fitbit-unionized 2–0 (margins 3+4, sibling builder),
facial-rec 1–0 (margin 3, run 2 lost to restart), split 1–1 vs Oura-68
(sibling run; earlier run Oura-68 won 2–0 — near-duel noise, both recorded).
Smartwatch-4:17 beat Oura-68 2–0 (3+3) and Oura-41 2–0 (3+3); Oura-41 beat
Oura-68 2–0 (3+3). Entry switched smartwatch → badge after duel 12.
Rescue build: prior builder (df6980de) left 67 candidates, 14-shortlist,
duels 1–2; duels 7–12 run by this builder; sibling rescue builder (857372e0)
was flag-blocked before pushing and picked the same badge line.

**Verify:** run `node main.ts` (writes `output/entry.txt`, byte-checked on
read-back) and `node main.ts --self-test` (rule rejections, 200-char
acceptance, temp-dir round-trip). Delete `output/` afterwards.
