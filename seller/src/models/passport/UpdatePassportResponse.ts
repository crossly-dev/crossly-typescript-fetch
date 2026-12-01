import { ListPassportsItem, ListPassportsItemFromJSON, ListPassportsItemToJSON } from './ListPassportsItem.ts';
export interface UpdatePassportResponse {
	data: ListPassportsItem;
}
export function UpdatePassportResponseFromJSON(json: any): UpdatePassportResponse {
	return UpdatePassportResponseFromJSONTyped(json, false);
}
export function UpdatePassportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportResponse {
	if (json == null) return json;
	return {
		'data': ListPassportsItemFromJSON(json['data']),
	};
}
export function UpdatePassportResponseToJSON(value?: UpdatePassportResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListPassportsItemToJSON(value.data),
	};
}
