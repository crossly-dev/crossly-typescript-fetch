import { CreateCosmCosmeticClaimResponseData, CreateCosmCosmeticClaimResponseDataFromJSON, CreateCosmCosmeticClaimResponseDataToJSON } from './CreateCosmCosmeticClaimResponseData.ts';
export interface CreateCosmCosmeticClaimResponse {
	data: CreateCosmCosmeticClaimResponseData;
}
export function CreateCosmCosmeticClaimResponseFromJSON(json: any): CreateCosmCosmeticClaimResponse {
	return CreateCosmCosmeticClaimResponseFromJSONTyped(json, false);
}
export function CreateCosmCosmeticClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticClaimResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmCosmeticClaimResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmCosmeticClaimResponseToJSON(value?: CreateCosmCosmeticClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmCosmeticClaimResponseDataToJSON(value.data),
	};
}
