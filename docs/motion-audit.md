# Homepage motion audit

Reviewed the rendered markup and its React and CSS paths at 88c76fe before implementing Soft Knit. The baseline production build passes. ESLint also traversed nested worktrees and flagged the initial theme sync and old video setup in this checkout. These are engineering and design judgments, not visitor research.

| Interaction | What it does today | Decision for this pass |
| --- | --- | --- |
| Portrait in HeroMedia | Plays a single theme-specific video after load, fades to a still and follows desktop scroll at half speed. | Retire the walk and wave as agreed. The desk and window belong to the page edge. Moving them down by half the scroll distance breaks the edge alignment. Keep the entire scene still, including on mobile. No replacement loop. |
| Hero copy in globals.css | The eyebrow and heading rise 14px over 550ms, followed by the paragraph and actions. A 900ms marker stroke starts after 600ms. | Keep the easing, sequence and single stroke on “with founders.” Preserve immediate visibility for reduced motion. The old fourth step advertised the latest post, which stays in Writing. |
| Header in Nav and ThemeToggle | At 40px scroll the fixed header gains a translucent background, border and blur. The Writing dot pulses every 2.4s. The theme icons rotate and fade. | Keep all three and the hover colours. Keep the resting header clear over the artwork. Stay within the linen area while at the top. Keep the writing page navigation unchanged. The theme provider originally wrote light mode back on mount before reapplying a saved dark setting. Read the pre-paint class directly to avoid an extra transition. |
| Calls to action and contact | Text links change colour, buttons press down to 97%, form fields show focus, and submit communicates pending, error and success. | Keep the feedback with the two approved text actions and existing form. Keep a direct CV download in the footer. |
| Section headings in RevealObserver | The observer marks elements once at 12% intersection. Generic reveal elements are already visible. The highlighter is the visible scroll effect. | Keep the markers. Avoid introducing staggered scroll reveals that hide the work. |
| Stories in CaseRow and Specimens | Native modal, 420ms entrance, 260ms exit, Escape, backdrop and 110px touch dismissal. Diagrams draw in sequence, followed by moving dots. | Preserve gestures, timings, reading layout and diagrams. The previous dialog’s asynchronous close event can release the page lock after Next opens another dialog. Guard the lock across handoffs. |
| Experience in Timeline | Grid rows expand over 500ms, opacity changes and the plus rotates. | Keep the interaction. The expansion and rotation lack a reduced-motion override. Use the same final state immediately when requested. |
| Writing, reading and sharing | PostMotion starts diagrams as they enter view. ReadingBar tracks progress and headings. Clip pauses offscreen. ShareLinks acknowledges copy for two seconds. | Keep these paths outside the homepage redesign. The Writing pulse and animated post figures already respect reduced motion. |

## Guardrails

Compare the four case summaries and all four full stories to the baseline. Verify the header at the top and after scrolling, both colour themes, keyboard dismissal, next-story handoff, the contact link and the experience toggle. Inspect the edges on mobile, laptop and wide desktop. Do not send a test message through the live contact form. Evaluate further motion ideas separately, with the current interaction as the control.

## Verification on the branch

- Production build and TypeScript checks passed. ESLint reports no errors and three existing warnings about redundant directives in the Open Graph image routes. Separate worktrees are excluded from this checkout’s lint run.
- Compared rendered article text, including summaries, full stories and outcomes, against the production HTML from 88c76fe. All four matched exactly.
- Checked 34 viewport widths from 320 to 3840 CSS pixels in the browser. Confirmed no page overflow, unexpected heading or action wrapping, detached right edge, distorted artwork or navigation collisions at the sampled sizes.
- At 3840 CSS pixels the scene occupies the rightmost 2304 pixels from the top edge. The image response is a 2304 × 1297 WebP resampled from the selected 1672 × 941 artwork. It adds no new scene detail. The rendered homepage has no walking video, hold frame or poster references.
- Exercised theme switching and reload, mobile menu dismissal and focus, work and contact anchors, story progression from Fidamy through Droobi to Mustaa, Escape, background scrolling and the experience toggle. No email was sent.
- Reviewed reduced-motion code paths. Physical touch dragging and OS-level reduced-motion behaviour still need real-device checks. The dark theme uses the same illustration with adjusted brightness and saturation.

## Case study drawer B · review before changing the diagrams

The original 420 ms rise, 260 ms dismissal, 110 px touch threshold, Escape, backdrop and Next handoff all support reading. Keep them. A fixed 1,200 × 1,000 panel leaves too much unused space at 4K. With 1,101 CSS pixels available, the negative margin on each pull quote puts 115 px of it outside the drawer. Use the actual available grid width for the two columns. The repeated pull quotes have no dedicated margin in B.

The current drawings have a useful sequence. Outlines draw, connections appear, details settle, then dots travel. Preserve this rhythm, the clay accent and the reduced-motion state. Several SVG tracks jump between separate subpaths, and the SVG time starts with the document even when the drawer is closed. Make each connection a continuous route, start on open and keep all labels readable independent of motion. The existing writing figures share strip styles, so keep the new art scoped to these drawers.

| Case | What the original drawing misses | Visual direction |
| --- | --- | --- |
| Fidamy | The vendor branches read like a transaction that passes through a regulator. | Show the checkout, the three approved versions and the change in conversion. |
| Droobi | An organisation chart identifies teams but leaves out the hosting decision. | Connect the ten engineers to onshore hosting and the two hospitals. |
| Mustaa | The small diagram skips the tradable day, the heart of the product. | Follow one share through a tradable day and an exclusive reservation. |
| Abu Dhabi | The API labels compete with the journey and shrink on phones. | Trace the visa ID, the low-bandwidth upload and the passport check at arrival. |

### Drawer B checks

All four cases had zero horizontal overflow at 320, 390, 768, 999, 1000, 1101, 1280, 1920 and 3840 CSS pixels. At 1280 × 720 the drawer is 1136 × 662. At 3840 × 2160 it is 2272 × 1987. The output comparison excludes only the illustration region and its new labels. The case listing, outcomes and narrative still match the pre-B render. Reviewed both themes, Next, Escape and the sticky header. Physical drag dismissal and the OS reduced motion setting still need device checks.

## Glass navigation · 18 December

The first transparent header lost link contrast against the window frames. The opaque replacement hid the artwork and changed abruptly from a capsule to a full bar. Keep the 40px scroll threshold, the fixed positions of the links, the Writing pulse, focus behaviour and theme switch. Expand only the tinted glass behind the controls. Keep the menu above that layer. Use a solid surface for reduced transparency and unsupported blur, and switch states immediately for reduced motion.

## Small-screen menu · 18 December

At 390px the Menu label sits between the signature and the CV. It changes to Close as an unrounded panel switches from display none to grid, with no transition in either direction. Keep the 900px breakpoint, scroll glass, Writing pulse, theme animation, CV and existing dismissal paths. Put the trigger last so the panel can open beneath it. Animate the two strokes and the panel together, with a shorter exit. Keep closed links inert during the exit and skip transitions for reduced motion.

## 18 December 2026 · Homepage Reveal

After comparing the original homepage, a lighter media treatment and Reveal, Usman chose Reveal. This supersedes the earlier guidance on section entrances. The studio stays still. The existing marker, case drawer, experience controls and article motion keep their own timing.

Only blocks marked with `data-enter` animate, once on entry from below. The first easing curve settled too early for the movement to register while scrolling. Text now rises 22px over 640ms from 20% opacity. Media rises 26px from 96.5% size and 14% opacity over 720ms. Adjacent entries start 70ms apart, capped at 140ms. Server-rendered content stays visible without JavaScript. Initial content, long jumps and keyboard focus skip the entrance. Reduced motion disables these effects and smooth anchor scrolling.

Checked the homepage in the browser at 1280 × 720. “See my work” scrolled to 648px and the first case study settled at full opacity. About jumped directly to its section. Returning to Work kept the case study visible. The drawer opened and Escape closed it.
