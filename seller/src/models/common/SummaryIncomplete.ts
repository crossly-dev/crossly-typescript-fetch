export interface SummaryIncomplete {
	summary: string;
	incomplete: boolean;
}
export function SummaryIncompleteFromJSON(json: any): SummaryIncomplete {
	return SummaryIncompleteFromJSONTyped(json, false);
}
export function SummaryIncompleteFromJSONTyped(json: any, ignoreDiscriminator: boolean): SummaryIncomplete {
	if (json == null) return json;
	return {
		'summary': json['summary'],
		'incomplete': json['incomplete'],
	};
}
export function SummaryIncompleteToJSON(value?: SummaryIncomplete | null): any {
	if (value == null) return value;
	return {
		'summary': value.summary,
		'incomplete': value.incomplete,
	};
}
