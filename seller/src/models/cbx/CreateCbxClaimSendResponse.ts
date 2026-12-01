import { CreateCbxClaimSendResponseData, CreateCbxClaimSendResponseDataFromJSON, CreateCbxClaimSendResponseDataToJSON } from './CreateCbxClaimSendResponseData.ts';
export interface CreateCbxClaimSendResponse {
	data: CreateCbxClaimSendResponseData;
}
export function CreateCbxClaimSendResponseFromJSON(json: any): CreateCbxClaimSendResponse {
	return CreateCbxClaimSendResponseFromJSONTyped(json, false);
}
export function CreateCbxClaimSendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimSendResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxClaimSendResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxClaimSendResponseToJSON(value?: CreateCbxClaimSendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxClaimSendResponseDataToJSON(value.data),
	};
}
