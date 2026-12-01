export interface CreateListingRequestPolicies {
	returnPresetId?: string | null;
	shippingPresetId?: string | null;
	paymentPresetId?: string | null;
}
export function CreateListingRequestPoliciesFromJSON(json: any): CreateListingRequestPolicies {
	return CreateListingRequestPoliciesFromJSONTyped(json, false);
}
export function CreateListingRequestPoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingRequestPolicies {
	if (json == null) return json;
	return {
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
	};
}
export function CreateListingRequestPoliciesToJSON(value?: CreateListingRequestPolicies | null): any {
	if (value == null) return value;
	return {
		'returnPresetId': value.returnPresetId,
		'shippingPresetId': value.shippingPresetId,
		'paymentPresetId': value.paymentPresetId,
	};
}
