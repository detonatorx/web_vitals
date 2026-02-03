export const formatMs = (value: number) => `${Math.round(value)} ms`;

export const formatBytes = (value: number) => {
	if (value < 1024) {
		return `${value} B`;
	}

	const kb = value / 1024;
	if (kb < 1024) {
		return `${kb.toFixed(1)} KB`;
	}

	const mb = kb / 1024;
	return `${mb.toFixed(1)} MB`;
};

export const formatNumber = (value: number) => {
	return new Intl.NumberFormat("ru-RU").format(value);
};

export const formatPercent = (value: number) => `${(value * 100).toFixed(1)}%`;

export const formatDurationLong = (value: number) => {
	const seconds = Math.round(value / 1000);
	return `${seconds} сек`;
};

export const parseBytes = (value: string) => {
	const normalized = value.trim().toLowerCase();
	if (normalized.endsWith("mb")) {
		return Math.round(parseFloat(normalized) * 1024 * 1024);
	}
	if (normalized.endsWith("kb")) {
		return Math.round(parseFloat(normalized) * 1024);
	}
	return Number.parseFloat(normalized);
};
