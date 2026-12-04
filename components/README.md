# Components

The five components used in the improved onboarding step (Issue 1 fix). Each one uses values from `tokens/` and has stories in `stories/Components/`.

| Component | What it does | States in Storybook |
|---|---|---|
| `Button` | Action button | primary, secondary, ghost, small, loading, disabled |
| `Badge` | Small label on a card | recommended, popular, neutral, success |
| `ChannelCard` | One channel a new user can connect | default, recommended, connected, disabled |
| `RequirementChecklist` | What you need before Meta's pop-up; unlocks "Start setup" | empty, partial, all checked |
| `SetupAlert` | Result of the Meta step, with the reason and next steps | error, success, info |

- `components.css` holds the styles for all five and imports `tokens/tokens.css`.
- `sample-data.js` holds the illustrative copy used by the stories and screens.
