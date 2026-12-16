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
