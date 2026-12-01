export interface UpdateStorefrontShippingRequestShippingPolicyOrigin {
	postalCode: string;
	country?: string;
}
export function UpdateStorefrontShippingRequestShippingPolicyOriginFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyOrigin {
	return UpdateStorefrontShippingRequestShippingPolicyOriginFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyOriginFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyOrigin {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'],
		'country': json['country'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyOriginToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyOrigin | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'country': value.country,
	};
}
