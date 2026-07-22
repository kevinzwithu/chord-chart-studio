import React from 'react';
import PropTypes from 'prop-types';

import InputFormatEntry from './InputFormatEntry';

const allEntries = [
	{
		id: 'auto',
		label: '自动检测',
	},
	{
		id: 'chordPro',
		label: '括号和弦（ChordPro）',
	},
	{
		id: 'chordsOverLyrics',
		label: '歌词上方和弦（Ultimate Guitar…）',
	},
];

function InputFormatSelector(props) {
	const { setInputFormat, inputFormat, disableAll } = props;

	const rendered = allEntries.map((entry) => (
		<InputFormatEntry
			setInputFormat={setInputFormat}
			id={entry.id}
			key={entry.id}
			label={entry.label}
			inputFormat={inputFormat}
			isDisabled={disableAll}
		/>
	));

	return (
		<div className={'sim-InputFormat'}>
			输入格式：
			{rendered}
		</div>
	);
}

InputFormatSelector.propTypes = {
	disableAll: PropTypes.bool.isRequired,
	setInputFormat: PropTypes.func.isRequired,
	inputFormat: PropTypes.string.isRequired,
};

InputFormatSelector.defaultProps = {};

export default InputFormatSelector;
