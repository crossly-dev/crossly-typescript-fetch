export interface ListBuyerWalletPerksItem {
	kind: ListBuyerWalletPerksItemKindEnum;
	sellerUserId: string;
	storefrontId?: string | null;
	chain: string;
	contract: string;
	collectionName?: string | null;
	percentOffBps: number;
}
export enum ListBuyerWalletPerksItemKindEnum {
	Deal = 'deal',
	CollectionPerk = 'collection_perk'
}
export function ListBuyerWalletPerksItemFromJSON(json: any): ListBuyerWalletPerksItem {
	return ListBuyerWalletPerksItemFromJSONTyped(json, false);
}
export function ListBuyerWalletPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWalletPerksItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'sellerUserId': json['sellerUserId'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'chain': json['chain'],
		'contract': json['contract'],
		'collectionName': json['collectionName'] ?? undefined,
		'percentOffBps': json['percentOffBps'],
	};
}
export function ListBuyerWalletPerksItemToJSON(value?: ListBuyerWalletPerksItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'sellerUserId': value.sellerUserId,
		'storefrontId': value.storefrontId,
		'chain': value.chain,
		'contract': value.contract,
		'collectionName': value.collectionName,
		'percentOffBps': value.percentOffBps,
	};
}
