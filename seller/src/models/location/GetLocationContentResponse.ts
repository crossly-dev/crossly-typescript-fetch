import { GetLocationContentResponseData, GetLocationContentResponseDataFromJSON, GetLocationContentResponseDataToJSON } from './GetLocationContentResponseData.ts';
export interface GetLocationContentResponse {
	data: GetLocationContentResponseData;
}
export function GetLocationContentResponseFromJSON(json: any): GetLocationContentResponse {
	return GetLocationContentResponseFromJSONTyped(json, false);
}
export function GetLocationContentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponse {
	if (json == null) return json;
	return {
		'data': GetLocationContentResponseDataFromJSON(json['data']),
	};
}
export function GetLocationContentResponseToJSON(value?: GetLocationContentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLocationContentResponseDataToJSON(value.data),
	};
}
