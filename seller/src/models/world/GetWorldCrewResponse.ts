import { GetWorldCrewResponseData, GetWorldCrewResponseDataFromJSON, GetWorldCrewResponseDataToJSON } from './GetWorldCrewResponseData.ts';
export interface GetWorldCrewResponse {
	data: GetWorldCrewResponseData;
}
export function GetWorldCrewResponseFromJSON(json: any): GetWorldCrewResponse {
	return GetWorldCrewResponseFromJSONTyped(json, false);
}
export function GetWorldCrewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCrewResponse {
	if (json == null) return json;
	return {
		'data': GetWorldCrewResponseDataFromJSON(json['data']),
	};
}
export function GetWorldCrewResponseToJSON(value?: GetWorldCrewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldCrewResponseDataToJSON(value.data),
	};
}
