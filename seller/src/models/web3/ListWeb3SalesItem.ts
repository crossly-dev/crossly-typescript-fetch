import { ListWeb3AlertsItemCollection, ListWeb3AlertsItemCollectionFromJSON, ListWeb3AlertsItemCollectionToJSON } from './ListWeb3AlertsItemCollection.ts';
import { ListWeb3SalesItemToken, ListWeb3SalesItemTokenFromJSON, ListWeb3SalesItemTokenToJSON } from './ListWeb3SalesItemToken.ts';
export interface ListWeb3SalesItem {
	chain: string;
	contract: string;
	tokenId?: string | null;
	marketplace: string;
	from?: string | null;
	to?: string | null;
	priceWei?: string | null;
	currency?: string | null;
	txHash?: string | null;
	at: string;
	collection: ListWeb3AlertsItemCollection;
	token: ListWeb3SalesItemToken;
}
export function ListWeb3SalesItemFromJSON(json: any): ListWeb3SalesItem {
	return ListWeb3SalesItemFromJSONTyped(json, false);
}
export function ListWeb3SalesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SalesItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'] ?? undefined,
		'marketplace': json['marketplace'],
		'from': json['from'] ?? undefined,
		'to': json['to'] ?? undefined,
		'priceWei': json['priceWei'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'txHash': json['txHash'] ?? undefined,
		'at': json['at'],
		'collection': ListWeb3AlertsItemCollectionFromJSON(json['collection']),
		'token': ListWeb3SalesItemTokenFromJSON(json['token']),
	};
}
export function ListWeb3SalesItemToJSON(value?: ListWeb3SalesItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'marketplace': value.marketplace,
		'from': value.from,
		'to': value.to,
		'priceWei': value.priceWei,
		'currency': value.currency,
		'txHash': value.txHash,
		'at': value.at,
		'collection': ListWeb3AlertsItemCollectionToJSON(value.collection),
		'token': ListWeb3SalesItemTokenToJSON(value.token),
	};
}
