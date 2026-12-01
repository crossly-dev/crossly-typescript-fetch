import { GetCbxTreasuryResponseData, GetCbxTreasuryResponseDataFromJSON, GetCbxTreasuryResponseDataToJSON } from './GetCbxTreasuryResponseData.ts';
export interface GetCbxTreasuryResponse {
	data: GetCbxTreasuryResponseData;
}
export function GetCbxTreasuryResponseFromJSON(json: any): GetCbxTreasuryResponse {
	return GetCbxTreasuryResponseFromJSONTyped(json, false);
}
export function GetCbxTreasuryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxTreasuryResponse {
	if (json == null) return json;
	return {
		'data': GetCbxTreasuryResponseDataFromJSON(json['data']),
	};
}
export function GetCbxTreasuryResponseToJSON(value?: GetCbxTreasuryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxTreasuryResponseDataToJSON(value.data),
	};
}
