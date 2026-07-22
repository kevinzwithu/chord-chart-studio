import React from 'react';
import PropTypes from 'prop-types';

function PreviewError(props) {
	const { inputFormat, error } = props;

	return (
		<div className={'sim-Preview_Error'}>
			<p>
				使用指定的输入格式（{inputFormat}）解析歌曲时出错。
				<br />
				请修正输入内容或尝试其他格式。
				<br />
				错误详情：
			</p>
			<p>&quot;{error}&quot;</p>
			<p>
				提示：这通常是由未闭合的 &quot;[&quot;、&quot;&#123;&quot;
				或不受支持的 ChordPro 指令引起的
			</p>
		</div>
	);
}

PreviewError.propTypes = {
	error: PropTypes.string,
	inputFormat: PropTypes.string.isRequired,
};

PreviewError.defaultProps = {};

export default PreviewError;
