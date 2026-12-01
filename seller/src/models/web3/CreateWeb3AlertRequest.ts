export interface CreateWeb3AlertRequest {
	chain: CreateWeb3AlertRequestChainEnum;
	contract: string;
	price: string;
	tokenId?: string;
}
export enum CreateWeb3AlertRequestChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function CreateWeb3AlertRequestFromJSON(json: any): CreateWeb3AlertRequest {
	return CreateWeb3AlertRequestFromJSONTyped(json, false);
}
export function CreateWeb3AlertRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3AlertRequest {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'price': json['price'],
		'tokenId': json['tokenId'] ?? undefined,
	};
}
export function CreateWeb3AlertRequestToJSON(value?: CreateWeb3AlertRequest | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'price': value.price,
		'tokenId': value.tokenId,
	};
}
