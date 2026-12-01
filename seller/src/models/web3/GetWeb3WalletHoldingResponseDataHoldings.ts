export interface GetWeb3WalletHoldingResponseDataHoldings {
	key: string;
	chain: string;
	contract: string;
	tokenId: string;
	standard: string;
	balance: number;
	name?: string | null;
	collectionName?: string | null;
	imageUrl?: string | null;
	/** Already an inventory item (live, not archived). */
	inInventory: boolean;
}
export function GetWeb3WalletHoldingResponseDataHoldingsFromJSON(json: any): GetWeb3WalletHoldingResponseDataHoldings {
	return GetWeb3WalletHoldingResponseDataHoldingsFromJSONTyped(json, false);
}
export function GetWeb3WalletHoldingResponseDataHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3WalletHoldingResponseDataHoldings {
	if (json == null) return json;
	return {
		'key': json['key'],
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'standard': json['standard'],
		'balance': json['balance'],
		'name': json['name'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'inInventory': json['inInventory'],
	};
}
export function GetWeb3WalletHoldingResponseDataHoldingsToJSON(value?: GetWeb3WalletHoldingResponseDataHoldings | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'standard': value.standard,
		'balance': value.balance,
		'name': value.name,
		'collectionName': value.collectionName,
		'imageUrl': value.imageUrl,
		'inInventory': value.inInventory,
	};
}
