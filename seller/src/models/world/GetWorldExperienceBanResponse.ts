import { ListWorldExperienceBansItem, ListWorldExperienceBansItemFromJSON, ListWorldExperienceBansItemToJSON } from './ListWorldExperienceBansItem.ts';
export interface GetWorldExperienceBanResponse {
	data: ListWorldExperienceBansItem;
}
export function GetWorldExperienceBanResponseFromJSON(json: any): GetWorldExperienceBanResponse {
	return GetWorldExperienceBanResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceBanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBanResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceBansItemFromJSON(json['data']),
	};
}
export function GetWorldExperienceBanResponseToJSON(value?: GetWorldExperienceBanResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceBansItemToJSON(value.data),
	};
}
