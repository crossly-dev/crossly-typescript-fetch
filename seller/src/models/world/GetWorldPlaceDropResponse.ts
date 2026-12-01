import { GetWorldPlaceDropResponseData, GetWorldPlaceDropResponseDataFromJSON, GetWorldPlaceDropResponseDataToJSON } from './GetWorldPlaceDropResponseData.ts';
export interface GetWorldPlaceDropResponse {
	data: GetWorldPlaceDropResponseData;
}
export function GetWorldPlaceDropResponseFromJSON(json: any): GetWorldPlaceDropResponse {
	return GetWorldPlaceDropResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceDropResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlaceDropResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlaceDropResponseToJSON(value?: GetWorldPlaceDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlaceDropResponseDataToJSON(value.data),
	};
}
