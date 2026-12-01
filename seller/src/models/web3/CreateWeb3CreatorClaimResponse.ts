export interface CreateWeb3CreatorClaimResponse {
	chain: string;
	contract: string;
}
export function CreateWeb3CreatorClaimResponseFromJSON(json: any): CreateWeb3CreatorClaimResponse {
	return CreateWeb3CreatorClaimResponseFromJSONTyped(json, false);
}
export function CreateWeb3CreatorClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CreatorClaimResponse {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
	};
}
export function CreateWeb3CreatorClaimResponseToJSON(value?: CreateWeb3CreatorClaimResponse | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
	};
}
