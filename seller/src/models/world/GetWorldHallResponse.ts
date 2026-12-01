import { GetWorldHallResponseData, GetWorldHallResponseDataFromJSON, GetWorldHallResponseDataToJSON } from './GetWorldHallResponseData.ts';
export interface GetWorldHallResponse {
	data: GetWorldHallResponseData;
}
export function GetWorldHallResponseFromJSON(json: any): GetWorldHallResponse {
	return GetWorldHallResponseFromJSONTyped(json, false);
}
export function GetWorldHallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponse {
	if (json == null) return json;
	return {
		'data': GetWorldHallResponseDataFromJSON(json['data']),
	};
}
export function GetWorldHallResponseToJSON(value?: GetWorldHallResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldHallResponseDataToJSON(value.data),
	};
}
