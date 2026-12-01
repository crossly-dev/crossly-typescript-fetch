export interface GetWorldMarketResponseDataSale {
	/** deed listing id, lease id, street listing id, or null for Crossly's vacant plot. */
	listingId?: string | null;
	priceCents: number;
	per: GetWorldMarketResponseDataSalePerEnum;
	seller: GetWorldMarketResponseDataSaleSellerEnum;
	/** Plot maintenance after a purchase / a street's weekly upkeep, cents a week. */
	upkeepWeeklyCents?: number | null;
}
export enum GetWorldMarketResponseDataSalePerEnum {
	Week = 'week',
	Once = 'once'
}/**
*/
export enum GetWorldMarketResponseDataSaleSellerEnum {
	Crossly = 'crossly',
	Owner = 'owner'
}
export function GetWorldMarketResponseDataSaleFromJSON(json: any): GetWorldMarketResponseDataSale {
	return GetWorldMarketResponseDataSaleFromJSONTyped(json, false);
}
export function GetWorldMarketResponseDataSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataSale {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'priceCents': json['priceCents'],
		'per': json['per'],
		'seller': json['seller'],
		'upkeepWeeklyCents': json['upkeepWeeklyCents'] ?? undefined,
	};
}
export function GetWorldMarketResponseDataSaleToJSON(value?: GetWorldMarketResponseDataSale | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'priceCents': value.priceCents,
		'per': value.per,
		'seller': value.seller,
		'upkeepWeeklyCents': value.upkeepWeeklyCents,
	};
}
