export interface ListWorldPlaceOffersItemMarket {
	skuId: string;
	name: string;
	lowestAskCents?: number | null;
	lastSaleCents?: number | null;
}
export function ListWorldPlaceOffersItemMarketFromJSON(json: any): ListWorldPlaceOffersItemMarket {
	return ListWorldPlaceOffersItemMarketFromJSONTyped(json, false);
}
export function ListWorldPlaceOffersItemMarketFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceOffersItemMarket {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'name': json['name'],
		'lowestAskCents': json['lowestAskCents'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
	};
}
export function ListWorldPlaceOffersItemMarketToJSON(value?: ListWorldPlaceOffersItemMarket | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'name': value.name,
		'lowestAskCents': value.lowestAskCents,
		'lastSaleCents': value.lastSaleCents,
	};
}
