import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import "./App.css";
import { startWebVitals, type WebVitalMetric } from "./webVitals";
import { formatBytes, formatMs, formatNumber } from "./utils/format";

const LazyPanel = lazy(() => import("./components/LazyPanel"));

const METRIC_ORDER = ["FCP", "LCP", "CLS", "INP", "TTFB"] as const;
const METRIC_TITLES: Record<string, string> = {
	FCP: "First Contentful Paint",
	LCP: "Largest Contentful Paint",
	CLS: "Cumulative Layout Shift",
	INP: "Interaction to Next Paint",
	TTFB: "Time to First Byte",
};

function App() {
	const [metrics, setMetrics] = useState<Record<string, WebVitalMetric>>({});
	const [isLazyOpen, setIsLazyOpen] = useState(false);
	const [heavyState, setHeavyState] = useState<"idle" | "loading" | "done">(
		"idle",
	);
	const [heavyResult, setHeavyResult] = useState<number | null>(null);

	useEffect(() => {
		return startWebVitals((metric) => {
			setMetrics((prev) => ({ ...prev, [metric.name]: metric }));
		});
	}, []);

	const metricsList = useMemo(() => {
		return METRIC_ORDER.map((name) => metrics[name]).filter(
			(item): item is WebVitalMetric => Boolean(item),
		);
	}, [metrics]);

	const payloadExample = formatBytes(987654);
	const totalExample = formatNumber(1234567);

	const runHeavyTask = async () => {
		if (heavyState === "loading") {
			return;
		}

		setHeavyState("loading");
		const { runHeavyCalc } = await import("./utils/heavy");
		const result = runHeavyCalc(38000);
		setHeavyResult(result);
		setHeavyState("done");
	};

	return (
		<div className="app">
			<header className="hero">
				<div className="hero-title">
					<span className="badge">Web Performance</span>
					<h1>Core Web Vitals Playground</h1>
					<p>
						Пет-проект для наблюдения метрик, проверки tree-shaking
						и анализа сборки.
					</p>
				</div>
				<div className="hero-actions">
					<button
						className="primary"
						onClick={() => setIsLazyOpen((prev) => !prev)}
					>
						{isLazyOpen
							? "Скрыть lazy-панель"
							: "Показать lazy-панель"}
					</button>
					<button className="ghost" onClick={runHeavyTask}>
						{heavyState === "loading"
							? "Загрузка chunk…"
							: "Запустить тяжелую задачу"}
					</button>
				</div>
			</header>

			<section className="grid">
				<div className="card">
					<h2>Метрики в реальном времени</h2>
					<div className="metrics">
						{metricsList.length === 0 ? (
							<div className="muted">Собираем метрики…</div>
						) : (
							metricsList.map((metric) => (
								<div className="metric" key={metric.id}>
									<div className="metric-name">
										{METRIC_TITLES[metric.name] ??
											metric.name}
									</div>
									<div
										className={`metric-value ${metric.rating ?? "unknown"}`}
									>
										{metric.name === "CLS"
											? metric.value.toFixed(3)
											: formatMs(metric.value)}
									</div>
									<div className="metric-sub">
										delta:{" "}
										{metric.name === "CLS"
											? metric.delta.toFixed(3)
											: formatMs(metric.delta)}
									</div>
								</div>
							))
						)}
					</div>
				</div>

				<div className="card">
					<h2>Tree-shaking и код-сплит</h2>
					<ul className="list">
						<li>
							Используемые утилиты: размер {payloadExample} и
							число {totalExample}.
						</li>
						<li>
							Неиспользуемые экспорты в utils не попадают в
							сборку.
						</li>
						<li>
							Тяжелая задача загружается через динамический
							импорт.
						</li>
					</ul>
					<div className="result">
						{heavyState === "done" && heavyResult !== null
							? `Результат тяжелой задачи: ${formatNumber(heavyResult)}`
							: "Результат будет здесь после загрузки chunk."}
					</div>
				</div>

				<div className="card">
					<h2>Bundle Analyzer</h2>
					<p className="muted">
						Соберите проект в режиме анализа, чтобы получить
						интерактивную карту чанков.
					</p>
					<div className="code">npm run build:analyze</div>
				</div>
			</section>

			{isLazyOpen ? (
				<section className="lazy">
					<Suspense
						fallback={
							<div className="muted">Загрузка lazy-панели…</div>
						}
					>
						<LazyPanel />
					</Suspense>
				</section>
			) : null}
		</div>
	);
}

export default App;
