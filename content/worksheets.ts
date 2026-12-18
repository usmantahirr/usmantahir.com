export const homepagePrompts = {
  research: {
    label: "Find the words buyers use",
    text: `I’m building [product] for [person] who needs [outcome]. They currently use [alternative]. Here are their own words, with names removed [paste notes].

Suggest three searches they might make before they know my name. Mark these as guesses. For each search, look at the first five unpaid results and link to the pages you checked. If you can’t browse, ask me for the results and stop.

Classify the pages by what a visitor can do there. Which query suggests someone is looking for a product or service like mine? Which belongs in a guide instead? Explain any uncertainty. Don’t estimate search volumes.`,
  },
  alternatives: {
    label: "Compare three alternatives",
    text: `Here are two competing pages and what people do without buying anything [links, screenshots or notes]. I’m trying to help [person] decide [question].

For each alternative, list the promise, the first evidence a visitor sees, the next action and one question still unanswered. Quote the exact words or point to the part of the screenshot that supports each observation. Mark anything you can’t see as unknown.

Suggest one question our page could answer better using [our actual evidence]. Don’t invent customer opinions or write the homepage yet.`,
  },
  brief: {
    label: "Write a one-page brief",
    text: `Use my research above and these facts [paste what the product can do today]. Ask me one question at a time about any missing evidence.

Write a short brief with one primary visitor, the situation that brought them here, what they do today, the decision they face, our promise, the strongest proof we can show and one next action. Include one secondary visitor only if they need a different route.

Write three possible opening lines. Under each, name the evidence it needs and who might feel excluded. Flag any claim that a competitor could copy word for word. Wait for me to choose.`,
  },
  brand: {
    label: "Turn references into design rules",
    text: `Use the approved brief and these references [attach two pages you like and one you dislike]. I want people to feel [two qualities]. I especially like [one detail] because [reason].

Explain how the type, spacing, colour, imagery and placement of the main action create that impression. Point to visible details. Turn these observations into a short set of rules for my page. For each rule, give one example and one thing to avoid.

Preserve [brand constraints]. Do not reproduce another site’s artwork, wording or layout. Ask me to approve the direction before drawing the page.`,
  },
  layout: {
    label: "Sketch three ways into the same page",
    text: `Using our brief, sketch three rough homepages in plain text. Keep the audience, promise, evidence and main action fixed. Open one with a demonstration, one with a customer problem and one with a short introduction and a choice of evidence. If we lack evidence for a version, say what’s missing and suggest an honest alternative.

For each, show what appears before scrolling on a phone, then list the remaining sections in order. Write the question each section answers. Explain what each version makes easy and what it delays. No code or visual polish yet.`,
  },
  build: {
    label: "Build a first draft you can undo",
    text: `Create a private preview of the layout I chose [paste layout]. Use the approved words, evidence and brand rules. Work on a copy. Preserve the current live site and existing working interactions. Don’t publish anything.

Show the whole page at phone and laptop widths. Use real headings and link labels. Mark missing evidence clearly in the draft. Don’t invent quotes, logos or numbers. Tell me which links and forms work and which are mock-ups. Stop for review before polishing.`,
  },
  refine: {
    label: "Improve one section at a time",
    text: `Review only [section] in these screenshots. Its job is to answer [visitor question]. I want the visitor to [action]. Keep [specific things that work] unchanged.

Identify the first thing that competes with the answer. Point to evidence in the screenshot. Suggest the smallest change and a check I can run to tell if it worked. If the problem is missing evidence, ask me for it instead of decorating the gap.

After I approve, change only that section. Show before and after at the same widths and list any effects on nearby sections.`,
  },
  test: {
    label: "Turn a failed task into a fix",
    text: `Here’s the task I gave a visitor [task]. Here’s what they said and did [anonymous notes]. Here’s the current page [screenshot or link].

Separate the observation from possible explanations. Quote the point where they got stuck. Give me one small change to try first, the risk of that change, and a pass or fail check in this form: Given [situation], when [action], then [visible outcome].

Write a neutral task for the next person that doesn’t reveal the answer. Tell me what I still need to test on a real device. Don’t claim a conversion improvement from these notes.`,
  },
};

export const designGuide = {
  file: "homepage-design-prompts.txt",
  text: [
    "How to make your website look less AI-generated · Usman Tahir",
    "Use one prompt at a time. Replace the brackets and keep a copy of each decision you approve. Remove private details before sharing notes.",
    ...Object.values(homepagePrompts).map(({ label, text }, i) => `${i + 1}. ${label}\n\n${text}`),
  ].join("\n\n"),
};

export const usageSheet = {
  file: "claude-code-comparison.txt",
  text: `Task and starting revision
What a correct answer must include
Model and effort setting
The one thing I’m changing

Record for both A and B
• Starting context from /context
• Session usage before and after from /usage, in the same units
• Extra requests needed to get a correct answer
• Time I spent checking or correcting it
• Did it pass my check? What did it miss?

Repeat on another task. Which setup would I keep for this kind of work?`,
};
