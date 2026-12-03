# respond.io Onboarding Redesign

Product Designer assessment for respond.io: improving the journey from sign-up to the first use of the Inbox.

## Links

- **Prototype (Task 2):** https://harbor-k.github.io/respondio-onboarding/screens/improved-step/ _(coming soon)_
- **Storybook:** https://harbor-k.github.io/respondio-onboarding/
- **Second screen made with an AI tool (Task 3):** https://harbor-k.github.io/respondio-onboarding/screens/second-screen/ _(coming soon)_

---

## Task 1 — Usability issues

_To be written._

### Issues found

1. _Issue — evidence_
2. _Issue — evidence_
3. _Issue — evidence (optional)_

### Ranking

_To be written._

### Chosen issue

_To be written._

### How to measure the fix (PostHog / Pendo)

_To be written._

---

## Task 2 — Prototype and components

_To be written._

### Before and after

_To be written._

### Trade-offs

_To be written._

### What I would do next

_To be written._

---

## Task 3 — Working with AI tools

- Component guide for AI tools and other teams: [`docs/components.md`](docs/components.md)
- Prompt used and corrections made: [`docs/prompt.md`](docs/prompt.md)
- Screen built with the AI tool: [`screens/second-screen/`](screens/second-screen/)

### Adoption plan

_To be written._

---

## Repo structure

```
README.md          ← links and written answers
tokens/            ← colour, type and spacing values
components/        ← the 3–5 components
stories/           ← Storybook stories for each component
screens/
  improved-step/   ← Task 2 prototype
  second-screen/   ← Task 3 screen made with an AI tool
docs/
  components.md    ← Task 3 instructions for AI tools and other teams
  prompt.md        ← Task 3 prompt used
```

## Run locally

```sh
npm install
npm run dev              # Screens at http://localhost:5173
npm run storybook        # Storybook at http://localhost:6006
```

Every push to `main` rebuilds and publishes both Storybook and the screens to GitHub Pages (see `.github/workflows/deploy-storybook.yml`).
