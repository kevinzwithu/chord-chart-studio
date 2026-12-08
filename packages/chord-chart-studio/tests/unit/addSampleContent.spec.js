import {
	dispatch,
	getState,
	resetStore,
} from '../integration/helpers/withStore';

import addSampleContent from '../../src/addSampleContent';
import { getAllTitles, getOne } from '../../src/db/files/selectors';
import { importFile } from '../../src/db/files/actions';
import { getSelectedId } from '../../src/fileManager/_state/selectors';
import gettingStarted from '../../src/gettingStarted.txt?raw';
import hallelujah from '../../src/sampleSong.txt?raw';
import wanXiang from '../../src/samples/晚想.txt?raw';

beforeEach(() => {
	resetStore();
});

describe('addSampleContent', () => {
	test('Module', () => {
		expect(typeof addSampleContent).toBe('function');
	});

	test('should create sample content if the files list is empty', () => {
		addSampleContent();

		const state = getState();

		const allTitles = getAllTitles(state);

		expect(allTitles.map(({ title }) => title)).toEqual([
			'夏宫遗事',
			'晚想',
		]);
		expect(getSelectedId(state)).toBe(allTitles[1].id);
	});

	test('updates unchanged samples in place and keeps the selected song', () => {
		dispatch(importFile('Hallelujah - Leonard Cohen', hallelujah));
		dispatch(importFile('Getting started', gettingStarted));
		const selected = getSelectedId(getState());

		addSampleContent();
		addSampleContent();

		const state = getState();
		const titles = getAllTitles(state);
		expect(titles).toHaveLength(2);
		expect(getSelectedId(state)).toBe(selected);
		expect(getOne(state, selected)).toMatchObject({
			title: '晚想',
			content: expect.stringContaining('打包起过'),
		});
		expect(getOne(state, titles[0].id)).toMatchObject({
			title: '夏宫遗事',
			content: expect.stringContaining('激烈的夏日雷雨'),
		});
	});

	test('moves the D key changes inside the pre-chorus and bridge of the untouched chart', () => {
		const previous = wanXiang
			.replace('#p\n\nkey D', 'key D\n\n#p')
			.replace('#b\n\nkey D', 'key D\n\n#b');
		dispatch(importFile('晚想', previous));
		const id = getSelectedId(getState());

		addSampleContent();

		const { content } = getOne(getState(), id);
		expect(content).toContain('#p\n\nkey D\n\nG C');
		expect(content).toContain('#b\n\nkey D\n\nG F.. G..');
		expect(content).toBe(wanXiang);
	});

	test('preserves edited samples and existing songs with a new sample title', () => {
		dispatch(importFile('Getting started', 'my edits'));
		dispatch(importFile('Hallelujah - Leonard Cohen', hallelujah));
		dispatch(importFile('夏宫遗事', 'my arrangement'));
		dispatch(importFile('晚想', 'key D\n\n#p\n\nmy edits'));
		const before = getState().db.files;

		addSampleContent();

		expect(getState().db.files).toEqual(before);
	});

	test('should not create sample content if files already exist', () => {
		dispatch(importFile('myTitle', 'myContent'));

		let state = getState();
		let allTitles = getAllTitles(state);

		expect(allTitles.length).toBe(1);
		expect(allTitles[0].title).toBe('myTitle');

		addSampleContent();

		state = getState();
		allTitles = getAllTitles(state);

		expect(allTitles.length).toBe(1);
		expect(allTitles[0].title).toBe('myTitle');
	});
});
