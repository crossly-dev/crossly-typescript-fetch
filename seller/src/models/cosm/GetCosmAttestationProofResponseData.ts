export interface GetCosmAttestationProofResponseData {
	included: boolean;
	reason: string;
}
export function GetCosmAttestationProofResponseDataFromJSON(json: any): GetCosmAttestationProofResponseData {
	return GetCosmAttestationProofResponseDataFromJSONTyped(json, false);
}
export function GetCosmAttestationProofResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAttestationProofResponseData {
	if (json == null) return json;
	return {
		'included': json['included'],
		'reason': json['reason'],
	};
}
export function GetCosmAttestationProofResponseDataToJSON(value?: GetCosmAttestationProofResponseData | null): any {
	if (value == null) return value;
	return {
		'included': value.included,
		'reason': value.reason,
	};
}
