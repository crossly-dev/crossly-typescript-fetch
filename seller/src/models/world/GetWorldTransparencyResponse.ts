import { GetWorldTransparencyResponseData, GetWorldTransparencyResponseDataFromJSON, GetWorldTransparencyResponseDataToJSON } from './GetWorldTransparencyResponseData.ts';
export interface GetWorldTransparencyResponse {
	data: GetWorldTransparencyResponseData;
}
export function GetWorldTransparencyResponseFromJSON(json: any): GetWorldTransparencyResponse {
	return GetWorldTransparencyResponseFromJSONTyped(json, false);
}
export function GetWorldTransparencyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponse {
	if (json == null) return json;
	return {
		'data': GetWorldTransparencyResponseDataFromJSON(json['data']),
	};
}
export function GetWorldTransparencyResponseToJSON(value?: GetWorldTransparencyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldTransparencyResponseDataToJSON(value.data),
	};
}
