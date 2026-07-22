export default {
	widgetsOrder: ['editorPreferences', 'key', 'preferences', 'layout'],

	allWidgets: {
		editorPreferences: {
			label: '编辑器设置',
			type: 'optionsGroup',
			icon: 'tune',

			groupWidgetsOrder: ['theme', 'chartFormat'],
			allGroupWidgets: {
				theme: {
					label: '主题',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'themeDark1',
								label: '深色 1（默认）',
								value: 'dark1',
							},
							{
								id: 'themeDark2',
								label: '深色 2',
								value: 'dark2',
							},
							{
								id: 'themeDark3',
								label: '深色 3',
								value: 'dark3',
							},
						],
					},
					option: {
						context: 'editorPreferences',
						key: 'theme',
					},
				},
				chartFormat: {
					label: '导出格式',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'formatChordMark',
								label: 'ChordMark',
								value: 'chordmark',
							},
							{
								id: 'formatChordMarkSrc',
								label: 'ChordMark（源文件）',
								value: 'chordmarkSrc',
							},
							{
								id: 'formatChordpro',
								label: 'ChordPro',
								value: 'chordpro',
							},
							{
								id: 'formatUG',
								label: 'UltimateGuitar',
								value: 'ultimateGuitar',
							},
						],
					},
					option: {
						context: 'editorPreferences',
						key: 'chartFormat',
					},
				},
			},
		},

		key: {
			label: '调性',
			type: 'optionsGroup',
			icon: 'music_note',

			groupWidgetsOrder: [
				'transposeValue',
				'preferredAccidentals',
				'symbolType',
			],
			allGroupWidgets: {
				transposeValue: {
					label: '移调',
					type: 'slider',
					typeOptions: {
						min: -11,
						max: 11,
						showPlusSymbol: true,
					},
					option: {
						context: 'songPreferences',
						key: 'transposeValue',
					},
				},

				preferredAccidentals: {
					label: '首选升降号',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'preferredAccidentalsAuto',
								label: '自动',
								value: 'auto',
							},
							{
								id: 'preferredAccidentalsSharp',
								label: '♯',
								value: 'sharp',
							},
							{
								id: 'preferredAccidentalsFlat',
								label: '♭',
								value: 'flat',
							},
						],
					},
					option: {
						context: 'songPreferences',
						key: 'preferredAccidentals',
					},
				},

				symbolType: {
					label: '和弦表示方式',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'symbolTypeChord',
								label: '和弦符号',
								value: 'chord',
							},
							{
								id: 'symbolTypeRoman',
								label: '罗马数字',
								value: 'roman',
							},
						],
					},
					option: {
						context: 'songPreferences',
						key: 'symbolType',
					},
				},
			},
		},

		preferences: {
			label: '和弦谱设置',
			type: 'optionsGroup',
			icon: 'tune',

			groupWidgetsOrder: [
				'chartType',
				'alignChordsWithLyrics',
				'alignBars',
				'autoRepeatChords',
				'expandSectionCopy',
			],
			allGroupWidgets: {
				chartType: {
					label: '显示内容',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'typedisplayAll',
								label: '显示全部',
								value: 'all',
							},
							{
								id: 'typedisplayLyrics',
								label: '仅歌词',
								value: 'lyrics',
							},
							{
								id: 'typedisplayChords',
								label: '仅和弦',
								value: 'chords',
							},
							{
								id: 'typedisplayChordsFirstLyricLine',
								label: '和弦＋首行歌词',
								value: 'chordsFirstLyricLine',
							},
						],
					},
					option: {
						context: 'songFormatting',
						key: 'chartType',
					},
				},
				alignChordsWithLyrics: {
					label: '和弦与歌词对齐',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'alignChordsWithLyrics',
					},
				},
				alignBars: {
					label: '对齐小节线',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'alignBars',
					},
				},
				autoRepeatChords: {
					label: '自动重复和弦',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'autoRepeatChords',
					},
				},
				expandSectionCopy: {
					label: '展开复制的段落',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'expandSectionCopy',
					},
				},
			},
		},

		layout: {
			type: 'optionsGroup',
			label: '版式',
			icon: 'view_compact',

			groupWidgetsOrder: [
				'fontSize',
				'columnsCount',
				'columnBreakOnSection',
				'documentMargins',
				'printInColor',
				'highlightColorScheme',
			],

			allGroupWidgets: {
				fontSize: {
					label: '字号',
					type: 'slider',
					typeOptions: {
						min: -5,
						max: +5,
						showPlusSymbol: true,
					},
					option: {
						context: 'songFormatting',
						key: 'fontSize',
					},
				},

				columnsCount: {
					label: '分栏数',
					type: 'slider',
					typeOptions: {
						min: 1,
						max: 4,
					},
					option: {
						context: 'songFormatting',
						key: 'columnsCount',
					},
				},

				columnBreakOnSection: {
					label: '按段落换栏',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'columnBreakOnSection',
					},
				},

				documentMargins: {
					label: '页边距',
					type: 'slider',
					typeOptions: {
						min: 1,
						max: 5,
					},
					option: {
						context: 'songFormatting',
						key: 'documentMargins',
					},
				},

				printInColor: {
					label: '彩色打印',
					type: 'toggle',
					option: {
						context: 'songFormatting',
						key: 'printInColor',
					},
				},

				highlightColorScheme: {
					label: '高亮配色',
					type: 'select',
					typeOptions: {
						allChoices: [
							{
								id: 'palette1',
								label: '方案 1（默认）',
								value: 'palette1',
							},
							{
								id: 'palette2',
								label: '方案 2',
								value: 'palette2',
							},
							{
								id: 'palette3',
								label: '方案 3',
								value: 'palette3',
							},
							{
								id: 'palette4',
								label: '方案 4',
								value: 'palette4',
							},
							{
								id: 'palette5',
								label: '方案 5',
								value: 'palette5',
							},
							{
								id: 'palette6',
								label: '方案 6',
								value: 'palette6',
							},
						],
					},
					option: {
						context: 'songFormatting',
						key: 'highlightColorScheme',
					},
				},
			},
		},
	},
};
