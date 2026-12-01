export interface ListWeb3ActivityItem {
	chain: string;
	contract: string;
	tokenId?: string | null;
	event: ListWeb3ActivityItemEventEnum;
	marketplace: string;
	fromAddress?: string | null;
	toAddress?: string | null;
	priceWei?: string | null;
	currency?: string | null;
	txHash?: string | null;
	occurredAt: Date;
}
export enum ListWeb3ActivityItemEventEnum {
	Sale = 'sale',
	Listing = 'listing',
	Offer = 'offer',
	Cancel = 'cancel'
}
export function ListWeb3ActivityItemFromJSON(json: any): ListWeb3ActivityItem {
	return ListWeb3ActivityItemFromJSONTyped(json, false);
}
export function ListWeb3ActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3ActivityItem {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'] ?? undefined,
		'event': json['event'],
		'marketplace': json['marketplace'],
		'fromAddress': json['fromAddress'] ?? undefined,
		'toAddress': json['toAddress'] ?? undefined,
		'priceWei': json['priceWei'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'txHash': json['txHash'] ?? undefined,
		'occurredAt': (new Date(json['occurredAt'])),
	};
}
export function ListWeb3ActivityItemToJSON(value?: ListWeb3ActivityItem | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'event': value.event,
		'marketplace': value.marketplace,
		'fromAddress': value.fromAddress,
		'toAddress': value.toAddress,
		'priceWei': value.priceWei,
		'currency': value.currency,
		'txHash': value.txHash,
		'occurredAt': (value.occurredAt.toISOString()),
	};
}
