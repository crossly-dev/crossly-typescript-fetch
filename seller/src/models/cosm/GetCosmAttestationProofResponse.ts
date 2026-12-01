import { GetCosmAttestationProofResponseData, GetCosmAttestationProofResponseDataFromJSON, GetCosmAttestationProofResponseDataToJSON } from './GetCosmAttestationProofResponseData.ts';
export interface GetCosmAttestationProofResponse {
	data: GetCosmAttestationProofResponseData;
}
export function GetCosmAttestationProofResponseFromJSON(json: any): GetCosmAttestationProofResponse {
	return GetCosmAttestationProofResponseFromJSONTyped(json, false);
}
export function GetCosmAttestationProofResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAttestationProofResponse {
	if (json == null) return json;
	return {
		'data': GetCosmAttestationProofResponseDataFromJSON(json['data']),
	};
}
export function GetCosmAttestationProofResponseToJSON(value?: GetCosmAttestationProofResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmAttestationProofResponseDataToJSON(value.data),
	};
}
