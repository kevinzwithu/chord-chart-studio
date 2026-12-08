import './ProsemirrorEditorView.scss';

import React, { useLayoutEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import { EditorState } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';
import { DOMParser as pmDOMParser } from 'prosemirror-model';

import getPlugins from './getPlugins';
import editorSchema from './schema';

import stateToText from './converters/stateToText';
import textToDom from './converters/textToDom';

import 'prosemirror-view/style/prosemirror.css';

function createEditorState(editorContent) {
	return EditorState.create({
		doc: pmDOMParser
			.fromSchema(editorSchema)
			.parse(textToDom(editorContent), { preserveWhitespace: 'full' }),
		plugins: getPlugins(),
	});
}

function createEditorView(editorState, updateFile, fileId) {
	return new EditorView(null, {
		state: editorState,
		dispatchTransaction: function dispatchTransaction(transaction) {
			const { state, transactions } =
				this.state.applyTransaction(transaction);

			this.updateState(state);

			if (transactions.some((tr) => tr.docChanged)) {
				updateFile(fileId, { content: stateToText(state) });
			}
		},
	});
}

function ProseMirrorEditorView(props) {
	const { selectedFileId, editorContent, updateFile } = props;

	const editorDom = useRef();
	const editorContentRef = useRef(editorContent);
	editorContentRef.current = editorContent;

	useLayoutEffect(() => {
		if (!selectedFileId || !editorDom.current) {
			return undefined;
		}

		const editorState = createEditorState(editorContentRef.current);
		const editorView = createEditorView(
			editorState,
			updateFile,
			selectedFileId
		);
		editorDom.current.appendChild(editorView.dom);

		// expose editor instance as a component property for unit tests
		ProseMirrorEditorView.editorView = editorView;

		return () => {
			editorView.destroy();
			if (ProseMirrorEditorView.editorView === editorView) {
				ProseMirrorEditorView.editorView = undefined;
			}
		};
	}, [selectedFileId, updateFile]);

	return <div className={'prosemirrorWrapper'} ref={editorDom} />;
}

ProseMirrorEditorView.defaultProps = {
	selectedFileId: '',
	editorContent: '',
};

ProseMirrorEditorView.propTypes = {
	selectedFileId: PropTypes.string,
	editorContent: PropTypes.string,
	updateFile: PropTypes.func.isRequired,
};

export default ProseMirrorEditorView;
