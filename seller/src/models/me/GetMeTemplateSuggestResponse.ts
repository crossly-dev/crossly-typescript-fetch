import { ListMeTemplatesItem, ListMeTemplatesItemFromJSON, ListMeTemplatesItemToJSON } from './ListMeTemplatesItem.ts';
export interface GetMeTemplateSuggestResponse {
	template: ListMeTemplatesItem;
}
export function GetMeTemplateSuggestResponseFromJSON(json: any): GetMeTemplateSuggestResponse {
	return GetMeTemplateSuggestResponseFromJSONTyped(json, false);
}
export function GetMeTemplateSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMeTemplateSuggestResponse {
	if (json == null) return json;
	return {
		'template': ListMeTemplatesItemFromJSON(json['template']),
	};
}
export function GetMeTemplateSuggestResponseToJSON(value?: GetMeTemplateSuggestResponse | null): any {
	if (value == null) return value;
	return {
		'template': ListMeTemplatesItemToJSON(value.template),
	};
}
