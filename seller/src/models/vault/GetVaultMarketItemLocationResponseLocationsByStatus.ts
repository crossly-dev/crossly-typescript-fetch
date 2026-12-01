export interface GetVaultMarketItemLocationResponseLocationsByStatus {
	listed?: number | null;
	received?: number | null;
	graded?: number | null;
	authenticated?: number | null;
	inTransit?: number | null;
	shippingOut?: number | null;
}
export function GetVaultMarketItemLocationResponseLocationsByStatusFromJSON(json: any): GetVaultMarketItemLocationResponseLocationsByStatus {
	return GetVaultMarketItemLocationResponseLocationsByStatusFromJSONTyped(json, false);
}
export function GetVaultMarketItemLocationResponseLocationsByStatusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseLocationsByStatus {
	if (json == null) return json;
	return {
		'listed': json['listed'] ?? undefined,
		'received': json['received'] ?? undefined,
		'graded': json['graded'] ?? undefined,
		'authenticated': json['authenticated'] ?? undefined,
		'inTransit': json['in_transit'] ?? undefined,
		'shippingOut': json['shipping_out'] ?? undefined,
	};
}
export function GetVaultMarketItemLocationResponseLocationsByStatusToJSON(value?: GetVaultMarketItemLocationResponseLocationsByStatus | null): any {
	if (value == null) return value;
	return {
		'listed': value.listed,
		'received': value.received,
		'graded': value.graded,
		'authenticated': value.authenticated,
		'in_transit': value.inTransit,
		'shipping_out': value.shippingOut,
	};
}
