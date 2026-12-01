export interface GetShopLimitResponseDataStores {
	/** null: listings published before stores existed (counted in the default store). */
	storefrontId?: string | null;
	name?: string | null;
	listings: number;
	valueCents: number;
}
export function GetShopLimitResponseDataStoresFromJSON(json: any): GetShopLimitResponseDataStores {
	return GetShopLimitResponseDataStoresFromJSONTyped(json, false);
}
export function GetShopLimitResponseDataStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseDataStores {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'name': json['name'] ?? undefined,
		'listings': json['listings'],
		'valueCents': json['valueCents'],
	};
}
export function GetShopLimitResponseDataStoresToJSON(value?: GetShopLimitResponseDataStores | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'name': value.name,
		'listings': value.listings,
		'valueCents': value.valueCents,
	};
}
