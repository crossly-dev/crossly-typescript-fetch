import { ListWorldStaffPostingsItem, ListWorldStaffPostingsItemFromJSON, ListWorldStaffPostingsItemToJSON } from './ListWorldStaffPostingsItem.ts';
export interface GetWorldStaffPostingResponse {
	data: ListWorldStaffPostingsItem;
}
export function GetWorldStaffPostingResponseFromJSON(json: any): GetWorldStaffPostingResponse {
	return GetWorldStaffPostingResponseFromJSONTyped(json, false);
}
export function GetWorldStaffPostingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffPostingResponse {
	if (json == null) return json;
	return {
		'data': ListWorldStaffPostingsItemFromJSON(json['data']),
	};
}
export function GetWorldStaffPostingResponseToJSON(value?: GetWorldStaffPostingResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldStaffPostingsItemToJSON(value.data),
	};
}
