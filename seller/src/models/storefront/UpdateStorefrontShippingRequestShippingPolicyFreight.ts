/** Wholesale LTL freight. */
export interface UpdateStorefrontShippingRequestShippingPolicyFreight {
	enabled: boolean;
	palletThresholdLbs?: number | null;
	quoteOnly?: boolean;
}
export function UpdateStorefrontShippingRequestShippingPolicyFreightFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyFreight {
	return UpdateStorefrontShippingRequestShippingPolicyFreightFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyFreightFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyFreight {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'palletThresholdLbs': json['palletThresholdLbs'] ?? undefined,
		'quoteOnly': json['quoteOnly'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyFreightToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyFreight | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'palletThresholdLbs': value.palletThresholdLbs,
		'quoteOnly': value.quoteOnly,
	};
}
