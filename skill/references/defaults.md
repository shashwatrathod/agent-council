# Agent Council — Default Configuration

These are the defaults used when no overrides are provided. Every parameter can be overridden via natural language in the `/council` command.

## Session Defaults

| Parameter | Default | Description |
|-----------|---------|-------------|
| `mode` | `brainstorm` | Interaction mode: `brainstorm`, `debate`, or `collaborate` |
| `persona_count` | 3-5 | Number of personas selected. Lead picks the most relevant. |
| `statement_limit` | ~300 words | Target length for opening statements / initial proposals. A guideline, not a hard cap. |
| `rebuttal_limit` | ~150 words | Target length for rebuttals and responses. A guideline, not a hard cap. |
| `rounds` | 1 (brainstorm/collaborate), 2 (debate) | Number of interaction rounds in Phase 2. |
| `codebase_context` | `true` | Whether the Lead reads relevant codebase files before spawning agents. |

## Output Defaults

The council's output format is determined by the task, not the skill. There is no fixed report template.

| Task Type | Expected Output |
|-----------|----------------|
| Architecture / design question | Written recommendation with trade-off analysis |
| "Implement X" / code task | Code changes (in collaborate mode) or implementation plan |
| "Should we use X vs Y?" | Structured comparison with recommendation |
| Brainstorm / ideation | Synthesized list of ideas with the Lead's assessment |
| Review / audit | Findings organized by severity with suggested fixes |

The Lead decides the appropriate output format based on what the user asked for. If the user specifies an output format (e.g., "give me a plan," "write the code," "make a diagram"), use that.

## Persona Defaults

The default persona pool is in `references/personas/`. The Lead selects from this pool based on problem relevance.

Available defaults: `architect`, `backend_engineer`, `frontend_engineer`, `uiux_designer`, `devops_engineer`, `cybersec_engineer`, `pragmatic_generalist`, `performance_thinker`

## Custom Personas

Users can define custom personas inline using natural language:

> `/council debate "should we use GraphQL?" with a "GraphQL Advocate" who strongly favors GraphQL and a "REST Purist" who thinks REST solves everything`

The Lead will create persona briefs for custom personas following the same structure as the reference personas (Vibe, Technical Bias, When Challenged, Collaboration Style).

## Mode Defaults

### Brainstorm
- Agents are **additive** — they build on each other's ideas
- Phase 2 is **idea synthesis**, not cross-examination
- Default rounds: 1

### Debate
- Agents are **adversarial** — they challenge each other's positions
- Phase 2 is **cross-examination** with pointed questions and rebuttals
- Default rounds: 2

### Collaborate
- Agents work on **complementary sub-tasks** in parallel
- Phase 2 is **integration review** — agents check each other's work for consistency
- Agents can communicate directly via SendMessage
- Default rounds: 1
