/** An owner's resale listing on this plot (deed-market.ts). */
export interface GetSpatialStreetResponseDataPlotsForSale {
	id: string;
	priceCents: number;
}
export function GetSpatialStreetResponseDataPlotsForSaleFromJSON(json: any): GetSpatialStreetResponseDataPlotsForSale {
	return GetSpatialStreetResponseDataPlotsForSaleFromJSONTyped(json, false);
}
export function GetSpatialStreetResponseDataPlotsForSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlotsForSale {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
	};
}
export function GetSpatialStreetResponseDataPlotsForSaleToJSON(value?: GetSpatialStreetResponseDataPlotsForSale | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
	};
}
