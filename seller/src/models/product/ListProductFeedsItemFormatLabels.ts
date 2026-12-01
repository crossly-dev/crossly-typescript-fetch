export interface ListProductFeedsItemFormatLabels {
	json?: string | null;
	csv?: string | null;
	xml?: string | null;
	tsv?: string | null;
	atom?: string | null;
}
export function ListProductFeedsItemFormatLabelsFromJSON(json: any): ListProductFeedsItemFormatLabels {
	return ListProductFeedsItemFormatLabelsFromJSONTyped(json, false);
}
export function ListProductFeedsItemFormatLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFormatLabels {
	if (json == null) return json;
	return {
		'json': json['json'] ?? undefined,
		'csv': json['csv'] ?? undefined,
		'xml': json['xml'] ?? undefined,
		'tsv': json['tsv'] ?? undefined,
		'atom': json['atom'] ?? undefined,
	};
}
export function ListProductFeedsItemFormatLabelsToJSON(value?: ListProductFeedsItemFormatLabels | null): any {
	if (value == null) return value;
	return {
		'json': value.json,
		'csv': value.csv,
		'xml': value.xml,
		'tsv': value.tsv,
		'atom': value.atom,
	};
}
