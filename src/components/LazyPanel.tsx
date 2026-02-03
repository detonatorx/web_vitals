import "./LazyPanel.css";

const LazyPanel = () => {
	return (
		<div className="lazy-panel">
			<h2>Lazy-панель</h2>
			<p>
				Этот блок загружается отдельным чанком и позволяет проверить
				поведение ленивой загрузки.
			</p>
			<div className="lazy-grid">
				<div className="lazy-card">
					<div className="lazy-label">Паттерн</div>
					<div className="lazy-value">Code Splitting</div>
				</div>
				<div className="lazy-card">
					<div className="lazy-label">Результат</div>
					<div className="lazy-value">Chunk изолирован</div>
				</div>
				<div className="lazy-card">
					<div className="lazy-label">Проверка</div>
					<div className="lazy-value">LCP/INP</div>
				</div>
			</div>
		</div>
	);
};

export default LazyPanel;
