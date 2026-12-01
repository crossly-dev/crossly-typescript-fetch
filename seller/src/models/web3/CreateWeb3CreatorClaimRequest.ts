export interface CreateWeb3CreatorClaimRequest {
	chain: CreateWeb3CreatorClaimRequestChainEnum;
	contract: string;
}
export enum CreateWeb3CreatorClaimRequestChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism'
}
export function CreateWeb3CreatorClaimRequestFromJSON(json: any): CreateWeb3CreatorClaimRequest {
	return CreateWeb3CreatorClaimRequestFromJSONTyped(json, false);
}
export function CreateWeb3CreatorClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CreatorClaimRequest {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
	};
}
export function CreateWeb3CreatorClaimRequestToJSON(value?: CreateWeb3CreatorClaimRequest | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
	};
}
