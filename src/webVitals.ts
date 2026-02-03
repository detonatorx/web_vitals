import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from "web-vitals";

export type WebVitalMetric = Metric & {
	rating?: "good" | "needs-improvement" | "poor";
};

type MetricHandler = (metric: WebVitalMetric) => void;

type StopFn = () => void;

export const startWebVitals = (onMetric: MetricHandler): StopFn => {
	const handler = (metric: Metric) => {
		onMetric(metric);
	};

	onCLS(handler);
	onFCP(handler);
	onINP(handler);
	onLCP(handler);
	onTTFB(handler);

	return () => undefined;
};
