import React from 'react';

import { render, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import UserGuide from '../../../../../../src/ui/sideBar/_components/UserGuide';

afterEach(cleanup);

describe('Footer', () => {
	test('should open the user guide in a new window', async () => {
		const { getByText } = render(<UserGuide />);
		const windowFocus = jest.fn();
		const windowOpen = jest.fn(() => ({ focus: windowFocus }));

		Object.defineProperty(window, 'open', {
			value: windowOpen,
		});

		const btn = getByText('用户指南');

		await userEvent.click(btn);

		expect(windowOpen).toHaveBeenCalledWith(
			'https://chord-chart-studio.netlify.app/docs/overview',
			'_blank'
		);
		expect(windowFocus).toHaveBeenCalledTimes(1);
	});
});
