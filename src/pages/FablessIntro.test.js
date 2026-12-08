import { render, screen } from '@testing-library/react';
import FablessIntro from './FablessIntro';

test('renders only the requested Fabless explanation', () => {
  render(<FablessIntro />);

  expect(screen.getByText(/Ghost is a Fabless/)).toHaveTextContent(
    'Ghost is a Fabless* firm, owned and managed by Dr. Mohsen Dirbaz.'
  );
  expect(screen.getAllByText('*', { selector: 'sup' })).toHaveLength(2);
  expect(screen.getByText('Fabless firms', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText(/Fabless firms/)).toBeInTheDocument();
  expect(screen.queryByRole('heading')).not.toBeInTheDocument();
});
