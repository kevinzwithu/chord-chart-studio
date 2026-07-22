import './VersionInfo.scss';

import React, { useEffect, useState } from 'react';

import Button from '../../_components/Button.jsx';
import Modal from '../../_components/Modal.jsx';

const hasSeenVersionInfoKey = 'chord-chart-studio.has-seen-version-info';

function VersionInfo() {
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		try {
			if (window.localStorage.getItem(hasSeenVersionInfoKey) !== 'true') {
				setIsOpen(true);
				window.localStorage.setItem(hasSeenVersionInfoKey, 'true');
			}
		} catch {
			// Storage can be unavailable in private browsing; the button still works.
		}
	}, []);

	return (
		<>
			<Button
				buttonName={'versionInfo'}
				type={'secondary'}
				onClick={() => setIsOpen(true)}
			>
				此版本
			</Button>

			{isOpen && (
				<Modal closeModal={() => setIsOpen(false)}>
					<article
						className={'versionInfo-dialog'}
						role={'dialog'}
						aria-modal={'true'}
						aria-labelledby={'versionInfo-title'}
					>
						<header className={'versionInfo-header'}>
							<h1 id={'versionInfo-title'}>关于此版本</h1>
							<button
								className={'versionInfo-close'}
								type={'button'}
								onClick={() => setIsOpen(false)}
								aria-label={'关闭'}
							>
								×
							</button>
						</header>

						<p>
							本项目 fork 自 Christophe Noël 创建的{' '}
							<a
								href={
									'https://chord-chart-studio.netlify.app/'
								}
								target={'_blank'}
								rel={'noreferrer'}
							>
								Chord Chart Studio 原项目
							</a>
							，并继续遵守{' '}
							<a
								href={
									'https://github.com/no-chris/chord-chart-studio/blob/master/LICENSE'
								}
								target={'_blank'}
								rel={'noreferrer'}
							>
								GNU GPL v3 许可证
							</a>
							。本软件按现状提供，不附带任何担保。
						</p>

						<h2>署名</h2>
						<ul>
							<li>原项目与 ChordMark：Christophe Noël</li>
							<li>此分支的修改与中文化：Kevinz Bright</li>
							<li>Chord Chart Studio 标志设计：Dieter Raber</li>
						</ul>

						<h2>ChordMark 介绍文档</h2>
						<ul>
							<li>
								<a
									href={
										'https://chordmark.netlify.app/docs/overview'
									}
									target={'_blank'}
									rel={'noreferrer'}
								>
									ChordMark 概览与使用介绍
								</a>
							</li>
							<li>
								<a
									href={
										'https://chordmark.netlify.app/docs/overview/story'
									}
									target={'_blank'}
									rel={'noreferrer'}
								>
									ChordMark 的设计背景
								</a>
							</li>
						</ul>

						<h2>此版本的调整</h2>
						<p>
							这个分支以个人日常使用为目标：将主要界面和操作提示中文化；增加彩色打印与
							PDF
							导出选项，让和弦和段落标记更醒目；针对中文排版渲染进行部分优化；改善导入、文件管理、排版和打印体验；同时升级
							Node、Vite、Jest、Yarn
							及前端依赖，清理过时工具和配置，以获得更现代的构建流程并降低已知依赖安全风险。
						</p>

						<footer className={'versionInfo-footer'}>
							<Button
								buttonName={'closeVersionInfo'}
								type={'primary'}
								onClick={() => setIsOpen(false)}
							>
								知道了
							</Button>
						</footer>
					</article>
				</Modal>
			)}
		</>
	);
}

export { hasSeenVersionInfoKey };
export default React.memo(VersionInfo);
