import { CreateCbxClaimResponseData, CreateCbxClaimResponseDataFromJSON, CreateCbxClaimResponseDataToJSON } from './CreateCbxClaimResponseData.ts';
export interface CreateCbxClaimResponse {
	data: CreateCbxClaimResponseData;
}
export function CreateCbxClaimResponseFromJSON(json: any): CreateCbxClaimResponse {
	return CreateCbxClaimResponseFromJSONTyped(json, false);
}
export function CreateCbxClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxClaimResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxClaimResponseToJSON(value?: CreateCbxClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxClaimResponseDataToJSON(value.data),
	};
}
