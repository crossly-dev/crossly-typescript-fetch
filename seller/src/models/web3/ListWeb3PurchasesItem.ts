export interface ListWeb3PurchasesItem {
	chain: string;
	contract: string;
	tokenId: string;
	name?: string | null;
	collectionName?: string | null;
	/** Our CDN copy only. */
	imageUrl?: string | null;
	priceWei?: string | null;
	priceUsd?: number | null;
	marketplace: string;
	boughtAt: string;
	txHash?: string | null;
	/** Still in one of the user's linked wallets. */
	held: boolean;
}
export function ListWeb3PurchasesItemFromJSON(json: any): ListWeb3PurchasesItem {
	return ListWeb3PurchasesItemFromJSONTyped(json, false);
}
export function ListWeb3PurchasesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3PurchasesItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'name': json['name'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceWei': json['priceWei'] ?? undefined,
		'priceUsd': json['priceUsd'] ?? undefined,
		'marketplace': json['marketplace'],
		'boughtAt': json['boughtAt'],
		'txHash': json['txHash'] ?? undefined,
		'held': json['held'],
	};
}
export function ListWeb3PurchasesItemToJSON(value?: ListWeb3PurchasesItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'name': value.name,
		'collectionName': value.collectionName,
		'imageUrl': value.imageUrl,
		'priceWei': value.priceWei,
		'priceUsd': value.priceUsd,
		'marketplace': value.marketplace,
		'boughtAt': value.boughtAt,
		'txHash': value.txHash,
		'held': value.held,
	};
}
