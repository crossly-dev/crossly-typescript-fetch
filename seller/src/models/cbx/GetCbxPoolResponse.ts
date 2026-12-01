import { GetCbxPoolResponseData, GetCbxPoolResponseDataFromJSON, GetCbxPoolResponseDataToJSON } from './GetCbxPoolResponseData.ts';
export interface GetCbxPoolResponse {
	data: GetCbxPoolResponseData;
}
export function GetCbxPoolResponseFromJSON(json: any): GetCbxPoolResponse {
	return GetCbxPoolResponseFromJSONTyped(json, false);
}
export function GetCbxPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxPoolResponse {
	if (json == null) return json;
	return {
		'data': GetCbxPoolResponseDataFromJSON(json['data']),
	};
}
export function GetCbxPoolResponseToJSON(value?: GetCbxPoolResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxPoolResponseDataToJSON(value.data),
	};
}
