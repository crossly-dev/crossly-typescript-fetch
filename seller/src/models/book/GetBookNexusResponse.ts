import { GetBookNexusResponseData, GetBookNexusResponseDataFromJSON, GetBookNexusResponseDataToJSON } from './GetBookNexusResponseData.ts';
export interface GetBookNexusResponse {
	data: GetBookNexusResponseData;
}
export function GetBookNexusResponseFromJSON(json: any): GetBookNexusResponse {
	return GetBookNexusResponseFromJSONTyped(json, false);
}
export function GetBookNexusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponse {
	if (json == null) return json;
	return {
		'data': GetBookNexusResponseDataFromJSON(json['data']),
	};
}
export function GetBookNexusResponseToJSON(value?: GetBookNexusResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookNexusResponseDataToJSON(value.data),
	};
}
