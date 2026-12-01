export interface ListBuyerStoreCreditItem {
	accountId: string;
	storeId: string;
	storeName: string;
	storeSlug: string;
	balanceCents: number;
	currency: string;
	nextExpiryAt?: string | null;
}
export function ListBuyerStoreCreditItemFromJSON(json: any): ListBuyerStoreCreditItem {
	return ListBuyerStoreCreditItemFromJSONTyped(json, false);
}
export function ListBuyerStoreCreditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerStoreCreditItem {
	if (json == null) return json;
	return {
		'accountId': json['accountId'],
		'storeId': json['storeId'],
		'storeName': json['storeName'],
		'storeSlug': json['storeSlug'],
		'balanceCents': json['balanceCents'],
		'currency': json['currency'],
		'nextExpiryAt': json['nextExpiryAt'] ?? undefined,
	};
}
export function ListBuyerStoreCreditItemToJSON(value?: ListBuyerStoreCreditItem | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
		'storeId': value.storeId,
		'storeName': value.storeName,
		'storeSlug': value.storeSlug,
		'balanceCents': value.balanceCents,
		'currency': value.currency,
		'nextExpiryAt': value.nextExpiryAt,
	};
}
