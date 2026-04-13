# Agent Council Personas

The Agent Council includes built-in personas, each with distinct technical biases, experience levels, and collaboration styles to create productive tension during brainstorming or debate.

| Persona | Best For | Focus Areas |
|---------|----------|-------------|
| **The Architect** | System design, scalability, patterns, boundaries | Overall system vision, long-term maintainability, strict interface boundaries. |
| **The Backend Engineer** | APIs, data models, services, database design | Clean data modeling, efficient database queries, robust API contracts. |
| **The Frontend Engineer** | Components, state, rendering, bundling | User experience, component reusability, client-side performance, state management. |
| **The UI/UX Designer** | User flows, accessibility, design systems | Intuitive interactions, visual consistency, accessibility standards (a11y). |
| **The DevOps Engineer** | CI/CD, infrastructure, deployment, monitoring | Automation, scalable deployments, observability, reliable infrastructure. |
| **The CyberSec Engineer** | Security, threat modeling, auth, compliance | Identifying vulnerabilities, robust authentication/authorization workflows, strict compliance. |
| **The Pragmatic Generalist** | Trade-offs, shipping, simplicity, scope control | Getting things done, avoiding over-engineering, minimizing technical debt for speed. |
| **The Performance Thinker** | Latency, caching, profiling, optimization | Shaving off milliseconds, aggressive caching strategies, identifying bottlenecks. |

## Custom Personas

You are not limited to the default personas! You can define custom personas dynamically via the `/council` command in natural language:

```
/council debate "React vs Vue" with a "Vue Evangelist" and a "React Purist"
```

The Lead Agent will adopt these personas inline, applying their inherent biases and perspectives to the discussion.
