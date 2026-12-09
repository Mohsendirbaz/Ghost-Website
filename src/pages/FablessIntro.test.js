import { render, screen } from '@testing-library/react';
import FablessIntro from './FablessIntro';

test('renders only the requested Fabless explanation', () => {
  const { container } = render(<FablessIntro />);

  expect(screen.getByText(/Ghost is a Fabless/)).toHaveTextContent(
    'Ghost is a Fabless* firm, owned and managed by Dr. Mohsen Dirbaz.'
  );
  expect(screen.getAllByText('*', { selector: 'sup' })).toHaveLength(2);
  expect(screen.getByText('Fabless firms', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText(/Fabless firms/)).toBeInTheDocument();
  expect(screen.getByText(/His theoretical framework demonstrates/)).toHaveTextContent(
    'His theoretical framework demonstrates a pathway for voltage-controlled magnetism via spin-charge coupling, enabling low-power, electric-field-driven control of magnetic excitations without the energy losses and Joule heating associated with conventional electric currents.'
  );
  expect(screen.getByText(/Ghost aims to unlock/)).toHaveTextContent(
    'Ghost aims to unlock significant commercial potential in next-generation spintronics, ultra-low-power magnonic circuits, voltage-controlled skyrmion memory, and nanoscale electric-field sensors.'
  );
  expect(container.querySelectorAll('.hm-fabless > p')).toHaveLength(4);
  expect(container.querySelectorAll('.hm-fabless__body')).toHaveLength(2);
  expect(screen.queryByRole('heading')).not.toBeInTheDocument();
});
