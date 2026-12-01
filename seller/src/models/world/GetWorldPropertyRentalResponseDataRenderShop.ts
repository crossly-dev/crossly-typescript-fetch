/** The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads. */
export interface GetWorldPropertyRentalResponseDataRenderShop {
	name: string;
	/** `#rrggbb`, or null for the street's default. */
	colour?: string | null;
}
export function GetWorldPropertyRentalResponseDataRenderShopFromJSON(json: any): GetWorldPropertyRentalResponseDataRenderShop {
	return GetWorldPropertyRentalResponseDataRenderShopFromJSONTyped(json, false);
}
export function GetWorldPropertyRentalResponseDataRenderShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseDataRenderShop {
	if (json == null) return json;
	return {
		'name': json['name'],
		'colour': json['colour'] ?? undefined,
	};
}
export function GetWorldPropertyRentalResponseDataRenderShopToJSON(value?: GetWorldPropertyRentalResponseDataRenderShop | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'colour': value.colour,
	};
}
