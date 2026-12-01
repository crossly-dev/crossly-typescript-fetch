export interface UpdateWholesaleListingTierItem {
	minQuantity: number;
	unitPriceCents: number;
}
export function UpdateWholesaleListingTierItemFromJSON(json: any): UpdateWholesaleListingTierItem {
	return UpdateWholesaleListingTierItemFromJSONTyped(json, false);
}
export function UpdateWholesaleListingTierItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleListingTierItem {
	if (json == null) return json;
	return {
		'minQuantity': json['minQuantity'],
		'unitPriceCents': json['unitPriceCents'],
	};
}
export function UpdateWholesaleListingTierItemToJSON(value?: UpdateWholesaleListingTierItem | null): any {
	if (value == null) return value;
	return {
		'minQuantity': value.minQuantity,
		'unitPriceCents': value.unitPriceCents,
	};
}
