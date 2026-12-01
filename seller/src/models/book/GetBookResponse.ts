import { GetBookResponseData, GetBookResponseDataFromJSON, GetBookResponseDataToJSON } from './GetBookResponseData.ts';
export interface GetBookResponse {
	data: GetBookResponseData;
}
export function GetBookResponseFromJSON(json: any): GetBookResponse {
	return GetBookResponseFromJSONTyped(json, false);
}
export function GetBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponse {
	if (json == null) return json;
	return {
		'data': GetBookResponseDataFromJSON(json['data']),
	};
}
export function GetBookResponseToJSON(value?: GetBookResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookResponseDataToJSON(value.data),
	};
}
