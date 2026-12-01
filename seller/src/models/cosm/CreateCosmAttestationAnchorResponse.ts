import { CreateCosmAttestationAnchorResponseData, CreateCosmAttestationAnchorResponseDataFromJSON, CreateCosmAttestationAnchorResponseDataToJSON } from './CreateCosmAttestationAnchorResponseData.ts';
export interface CreateCosmAttestationAnchorResponse {
	data: CreateCosmAttestationAnchorResponseData;
}
export function CreateCosmAttestationAnchorResponseFromJSON(json: any): CreateCosmAttestationAnchorResponse {
	return CreateCosmAttestationAnchorResponseFromJSONTyped(json, false);
}
export function CreateCosmAttestationAnchorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAttestationAnchorResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmAttestationAnchorResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmAttestationAnchorResponseToJSON(value?: CreateCosmAttestationAnchorResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmAttestationAnchorResponseDataToJSON(value.data),
	};
}
