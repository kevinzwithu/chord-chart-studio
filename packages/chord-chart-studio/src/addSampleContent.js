import { getStore } from './state/store';

import { getAllTitles, getOne } from './db/files/selectors';
import { importFile, updateFile } from './db/files/actions';

import gettingStarted from './gettingStarted.txt?raw';
import hallelujah from './sampleSong.txt?raw';
import wanXiang from './samples/晚想.txt?raw';
import xiaGongYiShi from './samples/夏宫遗事.txt?raw';

const samples = [
	{
		title: '夏宫遗事',
		content: xiaGongYiShi,
		oldTitle: 'Hallelujah - Leonard Cohen',
		oldContent: hallelujah,
	},
	{
		title: '晚想',
		content: wanXiang,
		previousContent: wanXiang.replace(/(#[pb])\n\nkey D/g, 'key D\n\n$1'),
		oldTitle: 'Getting started',
		oldContent: gettingStarted,
	},
];

export default function addSampleContent() {
	const store = getStore();
	const state = store.getState();
	const allTitles = getAllTitles(state);

	for (const sample of samples) {
		const { title, content, previousContent, oldTitle, oldContent } =
			sample;
		if (allTitles.length === 0) {
			store.dispatch(importFile(title, content));
			continue;
		}

		const existing = allTitles.find((file) => file.title === title);
		if (existing) {
			if (
				previousContent &&
				getOne(state, existing.id).content === previousContent
			) {
				store.dispatch(updateFile(existing.id, { content }));
			}
			continue;
		}

		const previous = allTitles.find(
			(file) =>
				file.title === oldTitle &&
				getOne(state, file.id).content === oldContent
		);
		if (previous) {
			store.dispatch(updateFile(previous.id, { title, content }));
		}
	}
}
