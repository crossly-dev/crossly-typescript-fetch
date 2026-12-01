export interface GetWeb3ProfileResponseNfts {
	chain: GetWeb3ProfileResponseNftsChainEnum;
	contract: string;
	tokenId: string;
	name?: string | null;
	imageUrl?: string | null;
	collectionName?: string | null;
}
export enum GetWeb3ProfileResponseNftsChainEnum {
	Ethereum = 'ethereum',
	Base = 'base',
	Polygon = 'polygon',
	Arbitrum = 'arbitrum',
	Optimism = 'optimism',
	Solana = 'solana'
}
export function GetWeb3ProfileResponseNftsFromJSON(json: any): GetWeb3ProfileResponseNfts {
	return GetWeb3ProfileResponseNftsFromJSONTyped(json, false);
}
export function GetWeb3ProfileResponseNftsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3ProfileResponseNfts {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
	};
}
export function GetWeb3ProfileResponseNftsToJSON(value?: GetWeb3ProfileResponseNfts | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'collectionName': value.collectionName,
	};
}
