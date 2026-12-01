import { GetWorldHomePlaceableResponseData, GetWorldHomePlaceableResponseDataFromJSON, GetWorldHomePlaceableResponseDataToJSON } from './GetWorldHomePlaceableResponseData.ts';
export interface GetWorldHomePlaceableResponse {
	data: GetWorldHomePlaceableResponseData;
}
export function GetWorldHomePlaceableResponseFromJSON(json: any): GetWorldHomePlaceableResponse {
	return GetWorldHomePlaceableResponseFromJSONTyped(json, false);
}
export function GetWorldHomePlaceableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponse {
	if (json == null) return json;
	return {
		'data': GetWorldHomePlaceableResponseDataFromJSON(json['data']),
	};
}
export function GetWorldHomePlaceableResponseToJSON(value?: GetWorldHomePlaceableResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldHomePlaceableResponseDataToJSON(value.data),
	};
}
