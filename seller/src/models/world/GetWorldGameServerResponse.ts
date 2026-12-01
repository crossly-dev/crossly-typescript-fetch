import { GetWorldGameServerResponseData, GetWorldGameServerResponseDataFromJSON, GetWorldGameServerResponseDataToJSON } from './GetWorldGameServerResponseData.ts';
export interface GetWorldGameServerResponse {
	data: GetWorldGameServerResponseData;
}
export function GetWorldGameServerResponseFromJSON(json: any): GetWorldGameServerResponse {
	return GetWorldGameServerResponseFromJSONTyped(json, false);
}
export function GetWorldGameServerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameServerResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameServerResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameServerResponseToJSON(value?: GetWorldGameServerResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameServerResponseDataToJSON(value.data),
	};
}
