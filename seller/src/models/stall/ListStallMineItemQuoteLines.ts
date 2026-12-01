export interface ListStallMineItemQuoteLines {
	label: string;
	cents: number;
}
export function ListStallMineItemQuoteLinesFromJSON(json: any): ListStallMineItemQuoteLines {
	return ListStallMineItemQuoteLinesFromJSONTyped(json, false);
}
export function ListStallMineItemQuoteLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStallMineItemQuoteLines {
	if (json == null) return json;
	return {
		'label': json['label'],
		'cents': json['cents'],
	};
}
export function ListStallMineItemQuoteLinesToJSON(value?: ListStallMineItemQuoteLines | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'cents': value.cents,
	};
}
