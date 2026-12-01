import { ListDeveloperAppClientVersionsItem, ListDeveloperAppClientVersionsItemFromJSON, ListDeveloperAppClientVersionsItemToJSON } from './ListDeveloperAppClientVersionsItem.ts';
export interface GetDeveloperAppClientVersionResponse {
	data: ListDeveloperAppClientVersionsItem;
}
export function GetDeveloperAppClientVersionResponseFromJSON(json: any): GetDeveloperAppClientVersionResponse {
	return GetDeveloperAppClientVersionResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppClientVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppClientVersionResponse {
	if (json == null) return json;
	return {
		'data': ListDeveloperAppClientVersionsItemFromJSON(json['data']),
	};
}
export function GetDeveloperAppClientVersionResponseToJSON(value?: GetDeveloperAppClientVersionResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDeveloperAppClientVersionsItemToJSON(value.data),
	};
}
