import { render, screen } from '@testing-library/react';
import FablessIntro from './FablessIntro';

test('renders the English Fabless explanation', () => {
  render(<FablessIntro />);

  expect(screen.getByRole('heading', { name: 'What “Fabless” means' })).toBeInTheDocument();
  expect(
    screen.getByText('Ghost is a Fabless* firm, owned and managed by Dr. Mohsen Dirbaz.')
  ).toBeInTheDocument();
  expect(screen.getByText('Fabless firms', { selector: 'strong' })).toBeInTheDocument();
});
