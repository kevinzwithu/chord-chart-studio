import React from 'react';

import { render, cleanup, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import VersionInfo, {
	hasSeenVersionInfoKey,
} from '../../../../../../src/ui/sideBar/_components/VersionInfo';

afterEach(() => {
	cleanup();
	window.localStorage.clear();
});

describe('VersionInfo', () => {
	test('opens automatically only on the first visit', async () => {
		const { unmount } = render(<VersionInfo />);

		expect(await screen.findByRole('dialog')).toBeInTheDocument();
		expect(window.localStorage.getItem(hasSeenVersionInfoKey)).toBe('true');

		unmount();
		render(<VersionInfo />);

		await waitFor(() => {
			expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		});
	});

	test('opens from the version button and closes from the dialog', async () => {
		window.localStorage.setItem(hasSeenVersionInfoKey, 'true');
		render(<VersionInfo />);

		await userEvent.click(screen.getByText('此版本'));
		expect(screen.getByRole('dialog')).toBeInTheDocument();

		await userEvent.click(screen.getByText('知道了'));
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});
});
