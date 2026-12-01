import { GetWorldHuntResponseData, GetWorldHuntResponseDataFromJSON, GetWorldHuntResponseDataToJSON } from './GetWorldHuntResponseData.ts';
export interface GetWorldHuntResponse {
	data: GetWorldHuntResponseData;
}
export function GetWorldHuntResponseFromJSON(json: any): GetWorldHuntResponse {
	return GetWorldHuntResponseFromJSONTyped(json, false);
}
export function GetWorldHuntResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponse {
	if (json == null) return json;
	return {
		'data': GetWorldHuntResponseDataFromJSON(json['data']),
	};
}
export function GetWorldHuntResponseToJSON(value?: GetWorldHuntResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldHuntResponseDataToJSON(value.data),
	};
}
