import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

jest.mock('../Pages/Home', () => () => null);

test('the Product Hunt link has a name even when the badge is hidden', () => {
  render(<App />);
  screen.getByAltText(/Product Hunt/).hidden = true;
  expect(screen.getByRole('link', { name: /Product Hunt/ })).toHaveAttribute(
    'href', expect.stringContaining('www.producthunt.com')
  );
});

test('read project documentation without leaving the dashboard', async () => {
  render(<App />);
  userEvent.click(screen.getByRole('button', { name: 'Documentation' }));
  const dialog = screen.getByRole('dialog', { name: 'Documentation' });
  expect(dialog).toHaveTextContent('Copy and paste the following markdown content');
  expect(screen.getByAltText('banner')).toHaveAttribute(
    'src', 'https://raw.githubusercontent.com/zhravan/github-readme-quotes/main/assets/README.png'
  );

  const documentPicker = screen.getByRole('combobox', { name: 'Document' });
  userEvent.selectOptions(documentPicker, 'CONTRIBUTING.md');
  expect(dialog).toHaveTextContent('All Changes Happen Through Pull Requests');
  expect(dialog.querySelector('a[href$="/CONTRIBUTING.md#themes-contribution"]')).toBeInTheDocument();

  userEvent.selectOptions(documentPicker, 'CODE_OF_CONDUCT.md');
  expect(dialog).toHaveTextContent('Our Pledge');
  userEvent.click(screen.getByRole('button', { name: 'Close documentation' }));
  await waitForElementToBeRemoved(dialog);
});
