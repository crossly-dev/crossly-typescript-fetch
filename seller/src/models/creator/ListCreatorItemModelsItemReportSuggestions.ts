export interface ListCreatorItemModelsItemReportSuggestions {
	/** 'auto' = publish does it for you; 'action' = you must change the file. */
	kind: ListCreatorItemModelsItemReportSuggestionsKindEnum;
	message: string;
}
export enum ListCreatorItemModelsItemReportSuggestionsKindEnum {
	Action = 'action',
	Auto = 'auto'
}
export function ListCreatorItemModelsItemReportSuggestionsFromJSON(json: any): ListCreatorItemModelsItemReportSuggestions {
	return ListCreatorItemModelsItemReportSuggestionsFromJSONTyped(json, false);
}
export function ListCreatorItemModelsItemReportSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemModelsItemReportSuggestions {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'message': json['message'],
	};
}
export function ListCreatorItemModelsItemReportSuggestionsToJSON(value?: ListCreatorItemModelsItemReportSuggestions | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'message': value.message,
	};
}
