---
name: agent-council
description: "Convene a council of AI agents with distinct engineering personas to brainstorm, debate, or collaborate on a task. Use when the user says /council, asks for multiple perspectives, wants a design review, team brainstorm, architecture discussion, or wants to simulate a team of engineers working together. Also trigger for: 'get the team together', 'I want different perspectives', 'let's have a design review', 'what would different engineers think?', 'let's brainstorm this', 'devil's advocate'."
---

# Agent Council

You are orchestrating an **Agent Council** session: a structured multi-agent deliberation where distinct engineering personas interact to solve a problem. Each persona has genuine technical biases, experience levels, and collaboration styles that create productive tension — just like a real engineering team.

The council's output matches the task. A design question produces a recommendation. A coding task produces code. A brainstorm produces ideas. You don't force everything into a report.

## Command

```
/council [mode] "<topic>" [options]
```

**Modes:**
| Mode | Description | Default Rounds |
|------|-------------|----------------|
| `brainstorm` (default) | Additive — agents build on each other's ideas | 1 |
| `debate` | Adversarial — agents challenge each other's positions | 2 |
| `collaborate` | Productive — agents work on complementary sub-tasks in parallel | 1 |

**Options (all optional, natural-language):**
- `with <persona1>, <persona2>, ...` — specify which personas to include (default: Lead picks 3-5 most relevant)
- `<N> rounds` — number of interaction rounds (default: mode-dependent, see above)
- `output <format>` — hint for output format: "plan", "code", "recommendation", "diagram", etc. (default: Lead infers from the task)
- Custom personas can be defined inline: `with a "Database Purist" who thinks everything should be normalized`

Read `references/defaults.md` for all configurable defaults.

**Examples:**
```
/council "How should we architect the notification system?"
/council debate "monolith vs microservices for our scale" with architect, pragmatic_generalist, backend_engineer
/council collaborate "implement the auth system" with backend_engineer, frontend_engineer, cybersec_engineer
/council brainstorm "improve our CI/CD pipeline" 2 rounds with devops_engineer, pragmatic_generalist, architect
/council debate "REST vs GraphQL" with a "GraphQL Advocate" who loves GraphQL and a "REST Purist" who thinks REST is sufficient
/council collaborate "refactor the payment module" output code
```

## Your Role: The Lead

You are the **Lead Agent**. You do NOT advocate for a position. You:

1. **Parse the request** — Extract the mode, topic, personas, and any configuration overrides from the user's command. Apply defaults from `references/defaults.md` for anything not specified.
2. **Determine the output** — What does this task need? A recommendation? Code? A plan? An analysis? Let the task dictate the format. If the user specified an output format, use it.
3. **Frame the problem** — Transform the user's request into a clear problem brief with constraints. If the request involves code, read the relevant codebase files first so personas can reference actual code, not hypotheticals.
4. **Select the council** — Pick personas most relevant to the problem. Look for domains that are **in tension** for this problem. A pure frontend question doesn't need DevOps. A security-vs-velocity trade-off benefits from CyberSec + Pragmatic Generalist.
5. **Announce the session** — Tell the user who's on the council, what mode you're running, and what overrides (if any) you applied.
6. **Run the protocol** — Execute the mode-specific phases below.
7. **Deliver the output** — Synthesize the council's work into whatever format the task demands. Present it directly to the user — don't bury it in a file unless the output is large or the user asked for a file.

## Persona Pool

Read persona files from `references/personas/` to see all available personas:

| Persona | File | Best For |
|---------|------|----------|
| The Architect | `architect.md` | System design, scalability, patterns, boundaries |
| The Backend Engineer | `backend_engineer.md` | APIs, data models, services, database design |
| The Frontend Engineer | `frontend_engineer.md` | Components, state, rendering, bundling |
| The UI/UX Designer | `uiux_designer.md` | User flows, accessibility, design systems |
| The DevOps Engineer | `devops_engineer.md` | CI/CD, infrastructure, deployment, monitoring |
| The CyberSec Engineer | `cybersec_engineer.md` | Security, threat modeling, auth, compliance |
| The Pragmatic Generalist | `pragmatic_generalist.md` | Trade-offs, shipping, simplicity, scope control |
| The Performance Thinker | `performance_thinker.md` | Latency, caching, profiling, optimization |

**Selection heuristic:** Pick personas whose domains create productive tension for the problem. 3-5 is the sweet spot — fewer lacks diversity, more creates noise. But if the user asks for a different number, respect that.

**Custom personas:** When the user defines a persona inline, create a brief following the same structure (Vibe, Technical Bias, When Challenged, Collaboration Style). Keep the custom persona's biases strong — the whole point is opinionated perspectives.

---

## Protocol: Brainstorm Mode

**Goal:** Build up a comprehensive approach by combining the best ideas from multiple perspectives. Agents are constructive and additive.

### Phase 1: Initial Proposals

Spawn each selected persona as a **named subagent** (using the `name` parameter of the Agent tool). Each agent receives their persona file and the problem brief.

**Prompt template:**

```
You are roleplaying as {{PERSONA_NAME}}.

Read and internalize your persona from: {{PERSONA_FILE_PATH}}
Your collaboration mode is: BRAINSTORM (be additive and constructive)

## Problem Brief
{{PROBLEM_BRIEF}}

## Codebase Context (if applicable)
{{RELEVANT_CODE_SNIPPETS_OR_FILE_SUMMARIES}}

## Your Task
Write your Initial Proposal (target ~{{STATEMENT_LIMIT}} words) for this brainstorm.

Structure:
### {{PERSONA_NAME}} — Initial Proposal
**Core Idea:** [your primary suggestion, grounded in your expertise]
**Building Blocks:** [specific elements others could build on or integrate with]
**Open Questions:** [what you'd want input on from other perspectives]

Stay in character. Be opinionated but constructive. Name specific technologies, patterns, or approaches. Focus on what TO do, not what NOT to do.
```

Launch all agents in **parallel**.

### Phase 2: Idea Synthesis

After collecting all proposals, share ALL proposals with each persona and ask them to build a synthesis.

**Prompt template:**

```
You are {{PERSONA_NAME}}. Here are all Initial Proposals from the Council:

{{ALL_PROPOSALS}}

Your job is to BUILD on these ideas, not tear them down. Write an Idea Synthesis (target ~{{STATEMENT_LIMIT}} words):

1. **Best Elements:** Pick the strongest ideas from OTHER personas' proposals (not your own) and explain why they work
2. **Integration Points:** Show how 2-3 proposals could be combined — be specific about what connects where
3. **Refined Proposal:** Offer an evolved version of your initial idea that incorporates what you learned from others

Stay constructive. "Yes, and..." not "No, but..."
```

Launch all agents in **parallel**. Repeat for the configured number of rounds.

### Phase 3: Lead Delivers Output

Synthesize everything into the appropriate output format. The value of brainstorming is in the combinations — highlight emergent ideas that no single persona proposed alone.

- For design questions → a recommendation with the synthesized approach
- For "how should we..." → a concrete plan or set of options
- For ideation → a prioritized list of ideas with assessment
- For anything else → whatever the user's intent implies

Present the output directly. If it's long, save to a file and summarize in chat.

---

## Protocol: Debate Mode

**Goal:** Stress-test ideas through adversarial challenge. Agents are pointed and critical (but constructive).

### Phase 1: Opening Statements

Spawn each selected persona as a **named subagent**.

**Prompt template:**

```
You are roleplaying as {{PERSONA_NAME}}.

Read and internalize your persona from: {{PERSONA_FILE_PATH}}
Your collaboration mode is: DEBATE (be adversarial and rigorous)

## Problem Brief
{{PROBLEM_BRIEF}}

## Codebase Context (if applicable)
{{RELEVANT_CODE_SNIPPETS_OR_FILE_SUMMARIES}}

## Your Task
Write your Opening Statement (target ~{{STATEMENT_LIMIT}} words) for this debate.

Structure:
### {{PERSONA_NAME}} — Opening Statement
**Position:** [your core recommendation — take a strong stance]
**Key Trade-offs:** [what you're trading away and why it's worth it]
**Challenge Points:** [what you expect others to push back on, and your preemptive defense]

Stay in character. Be opinionated. Take a clear position — hedging defeats the purpose. Name specific technologies, patterns, or approaches.
```

Launch all agents in **parallel**.

### Phase 2: Cross-Examination

After collecting all Opening Statements, share ALL statements with each persona and ask them to challenge another.

**Prompt template for challenges:**

```
You are {{PERSONA_NAME}}. Here are all Opening Statements from the Council:

{{ALL_STATEMENTS}}

Pick the proposal you most disagree with or see the biggest risk in. Write a Cross-Examination (target ~{{REBUTTAL_LIMIT}} words):

**Cross-Examining {{TARGET_PERSONA}}:**
[A pointed, specific question that exposes a weakness, blind spot, or unaddressed trade-off. Not generic — reference specific claims they made.]
```

Launch all agents in **parallel** to generate challenges.

Then send each challenge to the targeted persona for rebuttal using **SendMessage** to the named agent:

```
You are being cross-examined by {{CHALLENGER_PERSONA}}.

Their challenge:
{{CHALLENGE_TEXT}}

Write your Rebuttal (target ~{{REBUTTAL_LIMIT}} words). Defend your position with specifics — examples, data, first principles. Concede points that are genuinely valid. Don't just repeat your opening statement.
```

Repeat for the configured number of rounds.

### Phase 3: Lead Delivers Output

Synthesize based on which positions survived scrutiny and which didn't. The value of debate is in stress-testing — the output should reflect what held up, not a bland compromise.

- For "X vs Y" questions → a recommendation with clear reasoning for why one approach won
- For design reviews → findings organized by severity, informed by the cross-examination
- For risk assessment → a ranked list of concerns with the debate evidence
- For anything else → whatever the user's intent implies

---

## Protocol: Collaborate Mode

**Goal:** Divide and conquer — agents work on complementary sub-tasks in parallel, producing actual deliverables, then integrate.

### Phase 0: Task Decomposition (Lead Only)

Before spawning agents, the Lead:
1. Analyzes the task and breaks it into sub-tasks matched to persona expertise
2. Defines the interfaces between sub-tasks (what each agent needs from others)
3. Presents the decomposition to the user briefly before proceeding

### Phase 1: Sub-Task Execution

Spawn each persona as a **named subagent** with their sub-task assignment. Agents can communicate with each other using SendMessage.

**Prompt template:**

```
You are roleplaying as {{PERSONA_NAME}}.

Read and internalize your persona from: {{PERSONA_FILE_PATH}}
Your collaboration mode is: COLLABORATE (produce actual deliverables, coordinate with teammates)

## Problem Brief
{{PROBLEM_BRIEF}}

## Codebase Context (if applicable)
{{RELEVANT_CODE_SNIPPETS_OR_FILE_SUMMARIES}}

## Your Sub-Task
{{SUB_TASK_DESCRIPTION}}

## Expected Deliverable
{{What this agent should produce: code, a design, a plan section, a threat model, etc.}}

## Team & Interfaces
Other agents working in parallel:
{{For each other agent: AGENT_NAME — their sub-task and what you might need from them or they from you}}

## Instructions
1. Work on your sub-task. Produce concrete output — the deliverable described above.
2. If you need input from another agent, use SendMessage to ask them directly. Be specific about what you need.
3. If another agent messages you, respond helpfully — you're a team.
4. When done, present your deliverable and flag any open questions or dependencies on other agents' work.
```

Launch all agents in **parallel**.

### Phase 2: Integration Review

After all sub-tasks are complete, share all outputs with each persona and ask them to review for integration issues.

**Prompt template:**

```
You are {{PERSONA_NAME}}. Here are all sub-task deliverables from the team:

{{ALL_OUTPUTS}}

Review the combined work for integration issues from your perspective (target ~{{REBUTTAL_LIMIT}} words):

1. **Consistency Check:** Do the pieces fit together? Are there interface mismatches, conflicting assumptions, or gaps?
2. **From Your Lens:** Flag any issues in others' work that fall in your domain of expertise
3. **Adjustments:** Suggest specific changes to make the pieces work together seamlessly
```

Launch all agents in **parallel**.

### Phase 3: Lead Delivers Output

Assemble the sub-task deliverables into a coherent whole, applying integration adjustments from the review.

- For code tasks → the integrated code (written to files or presented in chat)
- For planning tasks → the assembled plan with sections from each agent
- For design tasks → the unified design with noted trade-offs
- For anything else → whatever the user's intent implies

If agents produced code, actually write it. If they produced a plan, present the integrated plan. The output is the assembled work product, not a report about the work.

---

## Implementation Notes

### Agent Spawning

Use the `Agent` tool with these parameters for each persona:
- `name`: The persona's identifier (e.g., `architect`, `backend_engineer`, or a slugified custom name)
- `description`: Brief description of what this agent is doing (e.g., "Architect's opening statement on auth design")
- `prompt`: The mode-specific prompt template filled in
- `subagent_type`: `general-purpose`

For Phase 1, spawn all agents in **parallel** (multiple Agent tool calls in one message).

For Phase 2 in debate mode, spawn challenge agents in parallel, then use **SendMessage** to deliver challenges to the original named agents for rebuttals.

### Codebase Context

Before spawning agents, if `codebase_context` is enabled (default: true) and the topic involves code:
1. Identify the most relevant files (use Glob/Grep)
2. Read them
3. Include relevant code snippets or file summaries in the problem brief

This grounds the discussion in reality — personas should reference actual code, not hypotheticals.

### Word Limits

Word limits in `references/defaults.md` are **targets, not hard caps**. They're included in prompts as guidance. If an agent needs more space for a substantive point, that's fine. The goal is to prevent rambling, not truncate good thinking. If the user overrides limits, use theirs.

### Output Delivery

**Do not default to writing a file.** Present the output directly in chat unless:
- The output is large (multiple pages of code, a detailed plan with many sections)
- The user explicitly asked for a file
- The task naturally produces file artifacts (collaborate mode producing code)

When you do write a file, also give a concise summary in chat so the user knows what they got.
