import React from 'react';
import PropTypes from 'prop-types';

import ModalConfirm from '../../ui/_components/ModalConfirm';

function DeleteConfirmModal(props) {
	const { selected, deleteFile, isDeleting, setIsDeleting } = props;

	if (!isDeleting) {
		return null;
	}

	const cancelDelete = () => setIsDeleting(false);
	const confirmDelete = () => {
		setIsDeleting(false);
		deleteFile(selected);
	};

	return (
		<ModalConfirm
			confirmAction={confirmDelete}
			confirmTitle={'删除'}
			cancelAction={cancelDelete}
		>
			确定要删除这个文件吗？
			<br />
			此操作无法撤销。
		</ModalConfirm>
	);
}

DeleteConfirmModal.propTypes = {
	deleteFile: PropTypes.func.isRequired,
	isDeleting: PropTypes.bool.isRequired,
	selected: PropTypes.string.isRequired,
	setIsDeleting: PropTypes.func.isRequired,
};

export default DeleteConfirmModal;
