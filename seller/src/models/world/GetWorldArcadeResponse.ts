import { GetWorldArcadeResponseData, GetWorldArcadeResponseDataFromJSON, GetWorldArcadeResponseDataToJSON } from './GetWorldArcadeResponseData.ts';
export interface GetWorldArcadeResponse {
	data: GetWorldArcadeResponseData;
}
export function GetWorldArcadeResponseFromJSON(json: any): GetWorldArcadeResponse {
	return GetWorldArcadeResponseFromJSONTyped(json, false);
}
export function GetWorldArcadeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldArcadeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldArcadeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldArcadeResponseToJSON(value?: GetWorldArcadeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldArcadeResponseDataToJSON(value.data),
	};
}
