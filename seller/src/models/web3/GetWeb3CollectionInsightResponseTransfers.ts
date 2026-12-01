export interface GetWeb3CollectionInsightResponseTransfers {
	kind: GetWeb3CollectionInsightResponseTransfersKindEnum;
	tokenId: string;
	from: string;
	to: string;
	txHash: string;
	at?: string | null;
	/** Wei (EVM) or lamports (Solana), for a sale or listing. */
	priceWei?: string | null;
	marketplace?: string | null;
}
export enum GetWeb3CollectionInsightResponseTransfersKindEnum {
	Sale = 'sale',
	Listing = 'listing',
	Transfer = 'transfer',
	Mint = 'mint',
	Burn = 'burn'
}
export function GetWeb3CollectionInsightResponseTransfersFromJSON(json: any): GetWeb3CollectionInsightResponseTransfers {
	return GetWeb3CollectionInsightResponseTransfersFromJSONTyped(json, false);
}
export function GetWeb3CollectionInsightResponseTransfersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseTransfers {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'tokenId': json['tokenId'],
		'from': json['from'],
		'to': json['to'],
		'txHash': json['txHash'],
		'at': json['at'] ?? undefined,
		'priceWei': json['priceWei'] ?? undefined,
		'marketplace': json['marketplace'] ?? undefined,
	};
}
export function GetWeb3CollectionInsightResponseTransfersToJSON(value?: GetWeb3CollectionInsightResponseTransfers | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'tokenId': value.tokenId,
		'from': value.from,
		'to': value.to,
		'txHash': value.txHash,
		'at': value.at,
		'priceWei': value.priceWei,
		'marketplace': value.marketplace,
	};
}
