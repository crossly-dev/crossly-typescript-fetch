export interface UpdateListingRequestPolicies {
	returnPresetId?: string | null;
	shippingPresetId?: string | null;
	paymentPresetId?: string | null;
}
export function UpdateListingRequestPoliciesFromJSON(json: any): UpdateListingRequestPolicies {
	return UpdateListingRequestPoliciesFromJSONTyped(json, false);
}
export function UpdateListingRequestPoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequestPolicies {
	if (json == null) return json;
	return {
		'returnPresetId': json['returnPresetId'] ?? undefined,
		'shippingPresetId': json['shippingPresetId'] ?? undefined,
		'paymentPresetId': json['paymentPresetId'] ?? undefined,
	};
}
export function UpdateListingRequestPoliciesToJSON(value?: UpdateListingRequestPolicies | null): any {
	if (value == null) return value;
	return {
		'returnPresetId': value.returnPresetId,
		'shippingPresetId': value.shippingPresetId,
		'paymentPresetId': value.paymentPresetId,
	};
}
