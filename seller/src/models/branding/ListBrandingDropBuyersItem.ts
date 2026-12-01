export interface ListBrandingDropBuyersItem {
	buyer?: string | null;
	units: number;
	purchaseId?: string | null;
	claimedAt: string;
}
export function ListBrandingDropBuyersItemFromJSON(json: any): ListBrandingDropBuyersItem {
	return ListBrandingDropBuyersItemFromJSONTyped(json, false);
}
export function ListBrandingDropBuyersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropBuyersItem {
	if (json == null) return json;
	return {
		'buyer': json['buyer'] ?? undefined,
		'units': json['units'],
		'purchaseId': json['purchaseId'] ?? undefined,
		'claimedAt': json['claimedAt'],
	};
}
export function ListBrandingDropBuyersItemToJSON(value?: ListBrandingDropBuyersItem | null): any {
	if (value == null) return value;
	return {
		'buyer': value.buyer,
		'units': value.units,
		'purchaseId': value.purchaseId,
		'claimedAt': value.claimedAt,
	};
}
