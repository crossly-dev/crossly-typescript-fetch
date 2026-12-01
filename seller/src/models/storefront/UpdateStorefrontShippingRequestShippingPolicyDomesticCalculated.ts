export interface UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
	enabled: boolean;
	services?: Array<string>;
	handlingFeeCents?: number;
	autoPurchaseLabel?: boolean;
}
export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
	return UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'services': json['services'] ?? undefined,
		'handlingFeeCents': json['handlingFeeCents'] ?? undefined,
		'autoPurchaseLabel': json['autoPurchaseLabel'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'services': value.services,
		'handlingFeeCents': value.handlingFeeCents,
		'autoPurchaseLabel': value.autoPurchaseLabel,
	};
}
