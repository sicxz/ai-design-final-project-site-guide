const steps = [
  {
    id: "overview",
    phase: "start",
    nav: "00 Overview",
    label: "Step 00",
    title: "Overview",
    goal: "Understand the final assignment.",
    whatToDo: [
      "You are building a live GitHub Pages project site for your AI+Design project.",
      "Your website should translate your Milanote board, research notes, process documentation, final outputs, and reflection into a clear public-facing presentation.",
      "The site must work as a case study, portfolio piece, process share, and product highlight."
    ],
    output: "A live GitHub Pages project site.",
    doneWhen: {
      intro: "You understand the four required jobs of the final site:",
      ordered: true,
      items: [
        "Project Archive / Research Process",
        "Case Study / Project Story",
        "Portfolio Presentation / Product Highlight",
        "Reflection / Learning"
      ]
    },
    mistake: "Do not treat the Milanote board as the final submission. Milanote is your process archive. The website is the final presentation.",
    checklist: [
      "I understand that the final site must be live on GitHub Pages.",
      "I understand that one complete webpage is the minimum.",
      "I understand that a multi-page site is allowed but not required.",
      "I understand that the website must include research/process, project story, final product/outcome, and reflection.",
      "I understand that the site must function as a case study, portfolio piece, process share, and product highlight.",
      "I understand that the Evaluation 3 criteria must be built into the relevant site sections, not added as a separate grading page."
    ],
    extras: [
      {
        title: "Evaluation map",
        type: "list",
        content: [
          "Research Dashboard: address approach, engagement, inquiry, sources, verification, and what changed in your thinking.",
          "Process Page or Section: address workflow, prompt experiments, iterations, pivots, discovery, what did not work, and what you would do differently.",
          "Product / Outcome Page or Section: address authorship and synthesis, including what you made, what is strongest, how AI shaped the outcome, what you selected or rejected, and what you would improve.",
          "Reflection / Interview: address learning prompts such as the click moment, then vs. now, growth, challenge, and what was useful."
        ]
      },
      {
        title: "What stays private",
        type: "list",
        content: [
          "Course-feedback details, attendance notes, missed deadlines, and private self-evaluation comments can stay in Canvas or the evaluation board unless your instructor asks you to publish them."
        ]
      }
    ]
  },
  {
    id: "organize-milanote",
    phase: "start",
    nav: "01 Organize Milanote",
    label: "Step 01",
    title: "Organize Milanote",
    goal: "Clean up your Milanote board so your project materials are easy to find.",
    whatToDo: [
      "Organize your Milanote board as a process archive.",
      "It should contain your research, notes, prompt experiments, model outputs, screenshots, drafts, decisions, pivots, and final work."
    ],
    output: "A readable Milanote board that can support your final project site.",
    doneWhen: "Your board has a clear Defined Deliverables note, process documentation, research/source notes, final deliverables, and links or images you may want to use on the website.",
    mistake: "Do not spend all your time making Milanote beautiful. Make it organized enough that you and the coding agent can find the important material.",
    checklist: [
      "I created a note titled \"Defined Deliverables.\"",
      "I included what I set out to produce.",
      "I included the formats I planned to make.",
      "I included the criteria guiding my outputs.",
      "I labeled my final deliverables clearly.",
      "I included process evidence, not just final images.",
      "I included research notes or source links.",
      "I included prompt experiments or AI outputs."
    ]
  },
  {
    id: "project-interview",
    phase: "start",
    nav: "02 Project Interview",
    label: "Step 02",
    title: "Project Interview",
    goal: "Use AI to help you explain your project in your own words.",
    whatToDo: [
      "Paste the Project Interview Prompt into ChatGPT, Claude, Gemini, or another AI tool.",
      "Answer one question at a time.",
      "The goal is not to let AI invent your project story. The goal is to help you say what your project is, what you investigated, what you made, and what you learned.",
      "Use the interview to answer the evaluation questions that can be built into the research, process, product, and reflection sections."
    ],
    output: "A Markdown file named project-interview.md.",
    doneWhen: "You have a clear project interview summary that explains your project title, question, research, process, final outcome, authorship, synthesis, and learning.",
    mistake: "Do not ask AI to summarize everything from your files without interviewing you first. Your interview is the source of truth.",
    checklist: [
      "I used the Project Interview Prompt.",
      "I answered the questions in my own words.",
      "I saved the result as project-interview.md.",
      "The file explains what I investigated.",
      "The file explains what I made or learned.",
      "The file lists evidence to include in the site.",
      "The file includes notes for research dashboard, process, product/outcome, and reflection sections."
    ]
  },
  {
    id: "design-direction",
    phase: "build",
    nav: "03 Design Direction",
    label: "Step 03",
    title: "Design Direction",
    goal: "Make visual choices before the coding agent builds the project site.",
    whatToDo: [
      "Create a design direction using Figma, Milanote, or your design program of choice.",
      "Decide the mood, colors, type direction, layout direction, references, and things to avoid."
    ],
    output: "A Figma style tile, Milanote visual direction column, or design file named design-system.md.",
    doneWhen: "You can give the coding agent clear design direction instead of letting it invent the look and feel.",
    mistake: "Do not let the AI automatically choose all colors, fonts, and layout decisions. This is a design class. Give it direction.",
    checklist: [
      "I chose a mood or tone for the site.",
      "I chose a color direction.",
      "I chose a typography direction.",
      "I collected at least one visual reference.",
      "I wrote down what the site should avoid.",
      "I saved or documented the design direction."
    ]
  },
  {
    id: "gather-files",
    phase: "build",
    nav: "04 Gather Files",
    label: "Step 04",
    title: "Gather Files",
    goal: "Put your materials where the coding agent can actually see them.",
    whatToDo: [
      "Create a local project folder.",
      "Add your project-interview.md, design-direction.md, images, screenshots, research notes, prompt logs, final outputs, and links."
    ],
    output: "A project folder ready for OpenCode or another coding agent.",
    doneWhen: "Your files are in one folder and the coding agent can inspect them.",
    mistake: "Do not leave your important files scattered across Downloads, Desktop, Google Drive, Milanote, and random folders. The coding agent needs local files it can access.",
    checklist: [
      "I created a project folder.",
      "I added project-interview.md.",
      "I added design-direction.md or equivalent design notes.",
      "I added images or screenshots.",
      "I added research notes or source material.",
      "I added final product files or screenshots.",
      "I checked that file names are simple and readable."
    ],
    extras: [
      {
        title: "Suggested structure",
        type: "code",
        content: "ai-design-project-site/\n  index.html\n  style.css\n  script.js\n  project-interview.md\n  design-direction.md\n  /images\n  /research\n  /notes\n  /final-product"
      }
    ]
  },
  {
    id: "build-with-opencode",
    phase: "build",
    nav: "05 Build with OpenCode",
    label: "Step 05",
    title: "Build with OpenCode",
    goal: "Use OpenCode or another coding agent to build the first working version of your project site.",
    whatToDo: [
      "Open the project folder in your coding agent.",
      "Give it the OpenCode Build Prompt.",
      "Ask it to inspect the files first, then build the site using your interview notes, design direction, and project evidence."
    ],
    output: "A first working version of the site, usually index.html and style.css.",
    doneWhen: "You can open the site locally and see your project story, research dashboard, process evidence, final product/outcome, and reflection.",
    mistake: "Do not submit the first generated version without reviewing it. The first version is a draft.",
    checklist: [
      "I gave OpenCode access to the correct project folder.",
      "I used the OpenCode Build Prompt.",
      "I checked that index.html exists.",
      "I checked that style.css exists.",
      "I opened the site locally.",
      "I checked that images load.",
      "I checked that the content matches my project.",
      "I checked that the evaluation criteria are built into the relevant sections instead of placed on a separate evaluation page."
    ]
  },
  {
    id: "revise-site",
    phase: "revise",
    nav: "06 Revise the Site",
    label: "Step 06",
    title: "Revise the Site",
    goal: "Make the site accurate, readable, and intentionally designed.",
    whatToDo: [
      "Review the generated site.",
      "Correct anything inaccurate.",
      "Replace generic language.",
      "Improve layout, section order, image choices, headings, and links.",
      "The site should sound like you and represent your actual project."
    ],
    output: "A revised final version of the project site.",
    doneWhen: "The site clearly shows what you investigated, what you found, how AI shaped the work, what you made or learned, where your process evidence lives, and how authorship and synthesis show up in the final outcome.",
    mistake: "Do not let AI-generated placeholder language remain in the final site.",
    checklist: [
      "I removed or replaced placeholder text.",
      "I checked that the project story is accurate.",
      "I checked that research connects to design decisions.",
      "I checked that the final product/outcome is easy to find.",
      "I checked that the design direction fits my project.",
      "I checked that links work.",
      "I checked that the reflection is included.",
      "I checked that the research dashboard addresses approach and engagement through inquiry and evidence.",
      "I checked that the process section addresses workflow, iteration, and pivots.",
      "I checked that the product/outcome section addresses authorship and synthesis.",
      "I checked the mobile layout."
    ]
  },
  {
    id: "publish-submit",
    phase: "deliver",
    nav: "07 Publish + Submit",
    label: "Step 07",
    title: "Publish + Submit",
    goal: "Publish your site with GitHub Pages and submit the required links.",
    whatToDo: [
      "Commit your files in GitHub Desktop, push to GitHub, turn on GitHub Pages, and submit your live URL in Canvas."
    ],
    output: "A live GitHub Pages URL.",
    doneWhen: "Your GitHub Pages link opens the finished project site in a browser.",
    mistake: "Do not submit the repository link instead of the live GitHub Pages link. You need both.",
    checklist: [
      "I committed my changes.",
      "I pushed to GitHub.",
      "I enabled GitHub Pages.",
      "I tested the live GitHub Pages URL.",
      "I copied the GitHub Pages URL.",
      "I copied the GitHub repository URL.",
      "I copied the Milanote board link.",
      "I wrote a short process note."
    ],
    extras: [
      {
        title: "Submit in Canvas",
        type: "list",
        ordered: true,
        content: [
          "Live GitHub Pages URL",
          "GitHub repository URL",
          "Milanote board link",
          "Brief process note"
        ]
      },
      {
        title: "Brief process note",
        type: "list",
        content: [
          "What did you use AI or OpenCode to help with?",
          "What did you revise yourself after the AI generated the first version?"
        ]
      },
      {
        title: "Final checklist",
        type: "list",
        content: [
          "My GitHub Pages link works.",
          "My site loads without needing a login.",
          "My images appear correctly.",
          "My navigation or section links work.",
          "My project title and name are visible.",
          "My final product or outcome is easy to find.",
          "My project story explains the work clearly.",
          "My research is connected to design decisions.",
          "My reflection is included.",
          "My research dashboard addresses approach and engagement through inquiry and evidence.",
          "My process section addresses workflow, iteration, and pivots.",
          "My product/outcome section addresses authorship and synthesis.",
          "My Milanote link is included.",
          "My site does not contain empty template sections.",
          "My site does not make claims that are not true.",
          "My site feels intentionally designed."
        ]
      },
      {
        title: "If you get stuck",
        type: "list",
        content: [
          "If you cloned the wrong folder, check GitHub Desktop > Repository > Show in Finder.",
          "If your AI tool cannot see your files, reopen the correct project folder.",
          "If GitHub Desktop shows too many changed files, make sure the current repository is the correct project folder.",
          "If Pages is not updating, commit your changes, push to GitHub, wait a few minutes, then refresh the Pages link.",
          "If you edited files but do not know how to push, open GitHub Desktop, write a short summary, click Commit to main, then click Push origin."
        ]
      }
    ]
  }
];

const prompts = [
  {
    id: "project-interview-prompt",
    phase: "start",
    title: "Project Interview Prompt",
    step: "Step 02",
    creates: "project-interview.md",
    summary: "Helps you explain the project clearly in your own words.",
    text: `You are going to interview me about my AI+Design project.

Your job is not to write the final website yet. Your job is to help me explain my project clearly in my own words so I can later turn it into a project website that must function as a case study, portfolio piece, process share, and product highlight.

Ask me one question at a time.

After each answer, ask a useful follow-up if needed. Do not rush to the final summary. Help me clarify what I mean.

Focus on:
- what my project is
- where the project started
- what question I investigated
- why the question mattered
- what research or sources informed the project
- what I found through research
- what I verified or questioned
- how my research dashboard can show approach, engagement, inquiry, and evidence
- how AI tools shaped the project
- what prompts or experiments mattered
- what my actual process looked like
- what iterations, pivots, failures, or discoveries mattered
- what I made or produced
- what is strongest in the final product or outcome
- what I selected, edited, rejected, or remade
- how my authorship and judgment shaped the result
- what changed during the process
- what decisions I made and why
- what images, screenshots, links, or artifacts should be included
- what belongs on the public site and what should stay in my private evaluation or Canvas reflection
- one click moment from the project or course
- how my thinking changed from the beginning to now
- where I grew or had to adapt
- what I learned
- what I would do next

Do not invent anything. If something is unclear, ask me.

After the interview, create a Markdown file called project-interview.md with these sections:

# Project Interview Notes

## Project Title
## One-Sentence Project Summary
## Starting Point
## Inquiry Question
## Why This Question Mattered
## Research and Sources
## What I Found
## Source Verification
## How Research Shaped the Project
## Research Dashboard / Approach and Engagement
## AI Tools and Prompt Experiments
## Process Page / Workflow and Pivots
## Final Product or Outcome
## Product Page / Authorship and Synthesis
## What I Learned
## Reflection Notes
## Private Evaluation Notes
## Evidence to Include
## Links and Workspace Materials

Write the Markdown in my voice as much as possible. Keep it clear, direct, and usable for building a project website. Keep private evaluation notes separate from text meant for the public website.`
  },
  {
    id: "design-direction-prompt",
    phase: "build",
    title: "Design Direction Prompt",
    step: "Step 03",
    creates: "design-direction.md or visual direction notes",
    summary: "Helps you make visual choices before building the site.",
    text: `You are helping me create a design direction for my AI+Design project website.

Do not design the website yet. Help me make visual decisions before I use a coding agent.

Ask me questions about:
- the mood or tone I want the site to have
- colors I want to use
- colors I want to avoid
- type styles I like
- websites, posters, albums, games, films, products, apps, or visual references that fit the project
- whether the site should feel minimal, experimental, academic, playful, dark, clean, chaotic, futuristic, handmade, editorial, or something else
- how I want people to feel when they view the project
- what kind of layout might fit the project

After asking enough questions, create a Markdown file called design-direction.md with these sections:

# Design Direction

## Project Mood
## Visual Keywords
## Color Direction
## Typography Direction
## Layout Direction
## Image / Media Direction
## References
## Avoid
## Notes for the Coding Agent

Keep the direction clear and usable. Do not make final design choices that I did not approve.`
  },
  {
    id: "file-check-prompt",
    phase: "build",
    title: "File Check Prompt",
    step: "Step 04",
    creates: "Checks whether the project folder is ready",
    summary: "Helps identify missing or scattered project materials.",
    text: `You are helping me check whether my AI+Design project website folder is ready for a coding agent.

Inspect the current folder and tell me:
1. What files and folders you see.
2. Whether project-interview.md is present.
3. Whether design-direction.md or design notes are present.
4. Whether images or screenshots are present.
5. Whether research notes, prompt logs, or final product files are present.
6. What appears to be missing.
7. What I should rename, move, or organize before building the site.

Do not build the site yet. Only help me check and organize the project folder.`
  },
  {
    id: "opencode-build-prompt",
    phase: "build",
    title: "OpenCode Build Prompt",
    step: "Step 05",
    creates: "First working website draft",
    summary: "Gives a coding agent the full first-build brief.",
    text: `You are helping me build a live GitHub Pages project website for my AI+Design project.

Before coding, inspect the current project folder and identify the available files.

Use these files as your main sources:
- project-interview.md = primary source for the project story
- design-direction.md = primary source for visual direction
- images, screenshots, research notes, prompt logs, experiment logs, and final outputs = supporting evidence

Do not invent project claims. If something is not in the interview notes or supporting materials, use clear editable placeholder text.

Goal:
Build a static project website that presents my AI+Design project clearly.

The site must work as a case study, portfolio piece, process share, and product highlight. It should show the project story, the process evidence, and the final outcome without reducing the whole assignment to only a case study.

Build the Evaluation 3 criteria into the relevant pages or sections. Do not create a separate "Final Evaluation" page by default.

The site must include four major page or section functions. If the site is one page, these can be sections. If the site is multi-page, these can be separate pages.

1. Research Dashboard / Approach and Engagement
Show the inquiry, sources, research notes, verification, discoveries, and evidence. Address engagement through what the student investigated, followed up on, questioned, and learned.

2. Process Page / Workflow and Iteration
Show the process, prompts, experiments, screenshots, decisions, pivots, failed attempts, and moments of discovery. Address process through evidence, not vague claims.

3. Product / Outcome Page / Authorship and Synthesis
Show the final design, prototype, artifact, image series, website, workflow, framework, or learning outcome that came from the project. Address authorship and synthesis by explaining what I made, what is strongest, how AI shaped the outcome, what I selected or rejected, and what I would improve.

4. Reflection / Learning
Include public-facing reflection about what changed in my thinking, what clicked, what I learned, and what I would do next.

Private course-feedback details, attendance notes, missed deadlines, workload friction, or comments meant only for the instructor should stay in Canvas or a private evaluation board unless I explicitly ask to publish them.

The order may vary depending on what makes the strongest presentation. Choose a clear structure and explain your choice.

Technical requirements:
- Use HTML and CSS.
- JavaScript is optional, but only use it if it adds a simple useful interaction.
- Do not use React.
- Do not use Tailwind.
- Do not use Bootstrap.
- Do not install packages.
- Do not create a build process.
- Make the code beginner-readable.
- Make the site work on GitHub Pages.
- Use semantic HTML.
- Use responsive CSS.
- Make sure image paths work correctly.

Design requirements:
- Follow design-direction.md.
- Do not choose a generic AI dashboard style unless it fits the project.
- Make the site feel intentionally designed.
- Use strong hierarchy, readable type, thoughtful spacing, and consistent visual rules.
- The site should feel like a project portfolio, case study, process share, and product highlight, not a business dashboard.

Suggested file structure:
- index.html
- style.css
- /images
- /notes if useful

Build expectations:
- Create a clear homepage or landing section.
- Include navigation to the major sections.
- Include project title, student name, course, and short project summary.
- Include a research dashboard or section that addresses approach and engagement through inquiry and evidence.
- Include process evidence that addresses workflow, iteration, prompts, pivots, and discovery.
- Include the project story or case study narrative.
- Include final product/outcome with authorship and synthesis clearly explained.
- Include links to Milanote, GitHub repo, GitHub Pages, Figma, Google Drive, or other workspaces if provided.
- Include a reflection or learning section with at least three paragraphs.
- Include placeholders only where needed.

Workflow:
1. Inspect the files.
2. Tell me what files you found.
3. Build or update the site.
4. Keep the code simple and readable.
5. After editing, summarize what changed.
6. Tell me how to preview locally.
7. Tell me how to commit, push, publish with GitHub Pages, and submit the live URL.

Important:
This site should be built from my project story and evidence. Do not summarize my project as if you are guessing. Use my interview notes as the source of truth.`
  },
  {
    id: "revision-check-prompt",
    phase: "revise",
    title: "Revision Check Prompt",
    step: "Step 06",
    creates: "Checks accuracy, design, evidence, and generic AI output",
    summary: "Helps review the draft before submitting.",
    text: `You are helping me revise my AI+Design project website.

Review the current site files and compare them to my project-interview.md, design-direction.md, and supporting materials.

Check for:
- invented claims
- generic AI language
- unclear project story
- missing research/process evidence
- missing research dashboard or approach/engagement evidence
- weak connection between research and design decisions
- missing process explanation about workflow, iteration, prompts, pivots, or discovery
- missing or poorly labeled final product/outcome
- missing authorship and synthesis explanation for the final product/outcome
- private self-evaluation or course-feedback material that should stay in Canvas instead of the public site
- broken links
- missing images
- image path problems
- unclear section hierarchy
- design choices that do not match design-direction.md
- placeholder text that still needs replacing
- mobile layout issues

Do not rewrite everything automatically.

First give me a clear revision list organized by priority:
1. Must fix before submitting
2. Should improve if I have time
3. Optional polish

Then make the highest-priority edits after I approve or clearly ask you to proceed.`
  },
  {
    id: "github-pages-publishing-prompt",
    phase: "deliver",
    title: "GitHub Pages Publishing Prompt",
    step: "Step 07",
    creates: "Publishing and troubleshooting support",
    summary: "Helps publish and verify the live GitHub Pages URL.",
    text: `You are helping me publish my static AI+Design project website with GitHub Pages.

First inspect the project folder and tell me:
1. Whether index.html exists at the correct level.
2. Whether style.css and script.js are linked correctly.
3. Whether image paths look GitHub Pages compatible.
4. Whether there are any obvious files missing.

Then give me step-by-step instructions for:
1. Previewing the site locally.
2. Committing changes in GitHub Desktop.
3. Pushing to GitHub.
4. Enabling GitHub Pages.
5. Finding the live GitHub Pages URL.
6. Testing the live URL.
7. Submitting the GitHub Pages URL, GitHub repository URL, Milanote board link, and short process note in Canvas.

Keep the instructions simple and direct.`
  }
];

const progressKey = "ai-design-case-study-guide-progress-v1";
const phaseLabels = {
  start: "Start here",
  build: "Build",
  revise: "Revise",
  deliver: "Final delivery"
};

const state = {
  selectedStepId: getInitialStepId(),
  selectedPromptId: null,
  progress: loadProgress()
};

const stepNav = document.querySelector("#stepNav");
const stepContent = document.querySelector("#stepContent");
const promptCards = document.querySelector("#promptCards");
const progressSummary = document.querySelector("#progressSummary");
const resetProgress = document.querySelector("#resetProgress");
const copyStatus = document.querySelector("#copyStatus");

function getInitialStepId() {
  const hashId = window.location.hash.replace("#", "");
  return steps.some((step) => step.id === hashId) ? hashId : steps[0].id;
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(progressKey)) || {};
  } catch (error) {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(progressKey, JSON.stringify(state.progress));
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

function renderContent(value) {
  if (typeof value === "string") {
    return `<div class="section-body"><p>${escapeHTML(value)}</p></div>`;
  }

  if (Array.isArray(value)) {
    return `<div class="section-body"><ul>${value.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul></div>`;
  }

  const tag = value.ordered ? "ol" : "ul";
  const intro = value.intro ? `<p>${escapeHTML(value.intro)}</p>` : "";
  const items = value.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
  return `<div class="section-body">${intro}<${tag}>${items}</${tag}></div>`;
}

function renderExtra(extra) {
  if (extra.type === "code") {
    return `
      <section class="extra-section">
        <h3>${escapeHTML(extra.title)}</h3>
        <pre class="code-block"><code>${escapeHTML(extra.content)}</code></pre>
      </section>
    `;
  }

  if (extra.type === "list") {
    const tag = extra.ordered ? "ol" : "ul";
    return `
      <section class="extra-section">
        <h3>${escapeHTML(extra.title)}</h3>
        <${tag}>${extra.content.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</${tag}>
      </section>
    `;
  }

  return "";
}

function getStepProgress(step) {
  const savedStep = state.progress[step.id] || {};
  const done = step.checklist.filter((item, index) => savedStep[index]).length;
  return {
    done,
    total: step.checklist.length
  };
}

function renderStepNav() {
  if (!stepNav) return;

  stepNav.innerHTML = steps.map((step) => {
    const progress = getStepProgress(step);
    const isActive = step.id === state.selectedStepId;
    const isComplete = progress.done === progress.total;
    return `
      <button class="step-nav-button ${isActive ? "active" : ""} ${isComplete ? "complete" : ""}" type="button" data-step-id="${escapeHTML(step.id)}" data-phase="${escapeHTML(step.phase)}" aria-current="${isActive ? "step" : "false"}">
        <span class="step-nav-title">${escapeHTML(step.nav)}</span>
        <span class="step-nav-progress">${escapeHTML(phaseLabels[step.phase])} · ${progress.done}/${progress.total} checked</span>
      </button>
    `;
  }).join("");
}

function renderStep() {
  if (!stepContent) return;

  const step = steps.find((item) => item.id === state.selectedStepId) || steps[0];
  const savedStep = state.progress[step.id] || {};
  stepContent.dataset.phase = step.phase;

  stepContent.innerHTML = `
    <span class="step-label">${escapeHTML(step.label)} · ${escapeHTML(phaseLabels[step.phase])}</span>
    <h2 class="step-title">${escapeHTML(step.title)}</h2>
    <p class="step-intro">${escapeHTML(step.goal)}</p>

    <div class="content-grid">
      <section class="content-section">
        <h3>Goal</h3>
        <p>${escapeHTML(step.goal)}</p>
      </section>

      <section class="content-section">
        <h3>What to do</h3>
        ${renderContent(step.whatToDo)}
      </section>

      <section class="content-section">
        <h3>Output</h3>
        <p>${escapeHTML(step.output)}</p>
      </section>

      <section class="content-section">
        <h3>Done when</h3>
        ${renderContent(step.doneWhen)}
      </section>

      <section class="content-section mistake">
        <h3>Common mistake to avoid</h3>
        <p>${escapeHTML(step.mistake)}</p>
      </section>

      <section class="content-section">
        <h3>Checklist</h3>
        <div class="checklist">
          ${step.checklist.map((item, index) => `
            <label class="checklist-item" for="${escapeHTML(step.id)}-${index}">
              <input id="${escapeHTML(step.id)}-${index}" type="checkbox" data-check-step="${escapeHTML(step.id)}" data-check-index="${index}" ${savedStep[index] ? "checked" : ""}>
              <span>${escapeHTML(item)}</span>
            </label>
          `).join("")}
        </div>
      </section>

      ${(step.extras || []).map(renderExtra).join("")}
    </div>
  `;
}

function renderPromptCards() {
  if (!promptCards) return;

  promptCards.innerHTML = prompts.map((prompt) => {
    const isOpen = prompt.id === state.selectedPromptId;
    const promptTextId = `prompt-text-${prompt.id}`;
    return `
      <article class="prompt-card ${isOpen ? "active" : ""}" data-prompt-id="${escapeHTML(prompt.id)}" data-phase="${escapeHTML(prompt.phase)}">
        <h3 class="prompt-card-title">${escapeHTML(prompt.title)}</h3>
        <p class="prompt-card-meta">${escapeHTML(prompt.step)} · ${escapeHTML(phaseLabels[prompt.phase])} - ${escapeHTML(prompt.creates)}</p>
        <p class="prompt-card-summary">${escapeHTML(prompt.summary)}</p>
        <div class="prompt-actions">
          <button class="copy-button" type="button" data-copy-prompt="${escapeHTML(prompt.id)}">Copy prompt</button>
          <button class="detail-button" type="button" data-open-prompt="${escapeHTML(prompt.id)}" aria-expanded="${isOpen}" aria-controls="${escapeHTML(promptTextId)}">${isOpen ? "Hide prompt" : "View prompt"}</button>
        </div>
        ${isOpen ? `
          <div class="prompt-detail">
            <p>Creates or helps with: ${escapeHTML(prompt.creates)}</p>
            <textarea id="${escapeHTML(promptTextId)}" class="prompt-text" readonly aria-label="${escapeHTML(prompt.title)} text">${escapeHTML(prompt.text)}</textarea>
          </div>
        ` : ""}
      </article>
    `;
  }).join("");

  resizePromptPageTextareas();
}

function resizePromptPageTextareas() {
  document.querySelectorAll(".prompt-library-page .prompt-text").forEach((textarea) => {
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight + 2}px`;
  });
}

function renderProgressSummary() {
  if (!progressSummary) return;

  const total = steps.reduce((sum, step) => sum + step.checklist.length, 0);
  const done = steps.reduce((sum, step) => sum + getStepProgress(step).done, 0);
  progressSummary.textContent = `${done}/${total} checklist items complete`;
}

function renderAll() {
  renderStepNav();
  renderStep();
  renderPromptCards();
  renderProgressSummary();
}

function selectStep(stepId, updateHash = true) {
  if (!stepContent) return;

  state.selectedStepId = stepId;
  if (updateHash) {
    history.replaceState(null, "", `#${stepId}`);
  }
  renderAll();
  stepContent.focus({ preventScroll: true });
}

function selectPrompt(promptId) {
  state.selectedPromptId = state.selectedPromptId === promptId ? null : promptId;
  renderPromptCards();
}

async function copyPrompt(promptId) {
  const prompt = prompts.find((item) => item.id === promptId);
  if (!prompt) return;

  try {
    await copyText(prompt.text);
    showCopyStatus(`Copied: ${prompt.title}`);
  } catch (error) {
    selectPromptText(prompt.id);
    showCopyStatus("Copy blocked. Prompt text selected for manual copying.");
  }
}

function selectPromptText(promptId) {
  if (state.selectedPromptId !== promptId) {
    state.selectedPromptId = promptId;
    renderPromptCards();
  }

  const textarea = document.getElementById(`prompt-text-${promptId}`);
  if (textarea) {
    textarea.focus();
    textarea.select();
  }
}

async function copyText(text) {
  if (window.navigator?.clipboard && window.isSecureContext) {
    try {
      await Promise.race([
        window.navigator.clipboard.writeText(text),
        new Promise((resolve, reject) => {
          window.setTimeout(() => reject(new Error("Clipboard timed out")), 800);
        })
      ]);
      return;
    } catch (error) {
      fallbackCopy(text);
      return;
    }
  }

  fallbackCopy(text);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Fallback copy failed");
  }
}

let copyStatusTimer;

function showCopyStatus(message) {
  if (!copyStatus) return;

  copyStatus.textContent = message;
  copyStatus.classList.add("visible");
  clearTimeout(copyStatusTimer);
  copyStatusTimer = window.setTimeout(() => {
    copyStatus.classList.remove("visible");
  }, 2400);
}

if (stepNav) {
  stepNav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-step-id]");
    if (!button) return;
    selectStep(button.dataset.stepId);
  });
}

if (stepContent) {
  stepContent.addEventListener("change", (event) => {
    const checkbox = event.target.closest("[data-check-step]");
    if (!checkbox) return;

    const stepId = checkbox.dataset.checkStep;
    const checkIndex = checkbox.dataset.checkIndex;
    state.progress[stepId] = state.progress[stepId] || {};
    state.progress[stepId][checkIndex] = checkbox.checked;
    saveProgress();
    renderStepNav();
    renderProgressSummary();
  });
}

if (promptCards) {
  promptCards.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    const copyButton = target?.closest("[data-copy-prompt]");
    if (copyButton) {
      copyPrompt(copyButton.dataset.copyPrompt);
      return;
    }

    const openButton = target?.closest("[data-open-prompt]");
    if (openButton) {
      selectPrompt(openButton.dataset.openPrompt);
    }
  });
}

if (resetProgress) {
  resetProgress.addEventListener("click", () => {
    const confirmed = window.confirm("Reset all checklist progress on this device?");
    if (!confirmed) return;
    state.progress = {};
    saveProgress();
    renderAll();
    showCopyStatus("Progress reset");
  });
}

window.addEventListener("hashchange", () => {
  const hashId = window.location.hash.replace("#", "");
  if (!steps.some((step) => step.id === hashId)) return;
  selectStep(hashId, false);
});

window.addEventListener("resize", resizePromptPageTextareas);

renderAll();
