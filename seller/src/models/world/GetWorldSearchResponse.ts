import { GetWorldSearchResponseData, GetWorldSearchResponseDataFromJSON, GetWorldSearchResponseDataToJSON } from './GetWorldSearchResponseData.ts';
export interface GetWorldSearchResponse {
	data: GetWorldSearchResponseData;
}
export function GetWorldSearchResponseFromJSON(json: any): GetWorldSearchResponse {
	return GetWorldSearchResponseFromJSONTyped(json, false);
}
export function GetWorldSearchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSearchResponse {
	if (json == null) return json;
	return {
		'data': GetWorldSearchResponseDataFromJSON(json['data']),
	};
}
export function GetWorldSearchResponseToJSON(value?: GetWorldSearchResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldSearchResponseDataToJSON(value.data),
	};
}
