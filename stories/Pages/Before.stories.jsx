import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { OnboardingPage } from '../../components/pages/OnboardingPage';
import { CatalogPage } from '../../components/pages/CatalogPage';
import { BeforeResultPage } from '../../components/pages/BeforeResultPage';

const meta = preview.meta({ title: 'Pages/Before', parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '680px' } } } });

export const Checklist = meta.story({ name: '1 · Onboarding checklist', render: () => <OnboardingPage /> });
export const Catalog = meta.story({
  name: '2 · Channel catalog',
  render: () => <CatalogPage />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('article')).toHaveLength(10);
  },
});
export const MetaResult = meta.story({ name: '3 · After Meta’s pop-up', render: () => <BeforeResultPage /> });
