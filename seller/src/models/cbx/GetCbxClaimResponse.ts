import { GetCbxClaimResponseData, GetCbxClaimResponseDataFromJSON, GetCbxClaimResponseDataToJSON } from './GetCbxClaimResponseData.ts';
export interface GetCbxClaimResponse {
	data: GetCbxClaimResponseData;
}
export function GetCbxClaimResponseFromJSON(json: any): GetCbxClaimResponse {
	return GetCbxClaimResponseFromJSONTyped(json, false);
}
export function GetCbxClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxClaimResponse {
	if (json == null) return json;
	return {
		'data': GetCbxClaimResponseDataFromJSON(json['data']),
	};
}
export function GetCbxClaimResponseToJSON(value?: GetCbxClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxClaimResponseDataToJSON(value.data),
	};
}
