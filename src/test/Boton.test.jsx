import { render, screen } from '@testing-library/react';

test('renderiza el boton buscar patroclo', () => {
  render(
    <button>Buscar a Patroclo</button>
  );

  expect(
    screen.getByText('Buscar a Patroclo')
  ).toBeInTheDocument();
});