import { GetWorldStandResponseData, GetWorldStandResponseDataFromJSON, GetWorldStandResponseDataToJSON } from './GetWorldStandResponseData.ts';
export interface GetWorldStandResponse {
	data: GetWorldStandResponseData;
}
export function GetWorldStandResponseFromJSON(json: any): GetWorldStandResponse {
	return GetWorldStandResponseFromJSONTyped(json, false);
}
export function GetWorldStandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponse {
	if (json == null) return json;
	return {
		'data': GetWorldStandResponseDataFromJSON(json['data']),
	};
}
export function GetWorldStandResponseToJSON(value?: GetWorldStandResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldStandResponseDataToJSON(value.data),
	};
}
