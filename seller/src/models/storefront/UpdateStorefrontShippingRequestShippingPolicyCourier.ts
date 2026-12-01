/** Same-day local courier (api-orders services/courier.ts). */
export interface UpdateStorefrontShippingRequestShippingPolicyCourier {
	enabled: boolean;
	radiusMiles?: number | null;
	feeCents?: number | null;
	/** Last order time for same-day, the seller's local clock. */
	cutoffLocal?: string | null;
}
export function UpdateStorefrontShippingRequestShippingPolicyCourierFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyCourier {
	return UpdateStorefrontShippingRequestShippingPolicyCourierFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyCourierFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyCourier {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'radiusMiles': json['radiusMiles'] ?? undefined,
		'feeCents': json['feeCents'] ?? undefined,
		'cutoffLocal': json['cutoffLocal'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyCourierToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyCourier | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'radiusMiles': value.radiusMiles,
		'feeCents': value.feeCents,
		'cutoffLocal': value.cutoffLocal,
	};
}
