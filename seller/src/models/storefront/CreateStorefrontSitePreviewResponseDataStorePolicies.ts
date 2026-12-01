export interface CreateStorefrontSitePreviewResponseDataStorePolicies {
	shipping?: string | null;
	returns?: string | null;
	payment?: string | null;
}
export function CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSON(json: any): CreateStorefrontSitePreviewResponseDataStorePolicies {
	return CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSONTyped(json, false);
}
export function CreateStorefrontSitePreviewResponseDataStorePoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataStorePolicies {
	if (json == null) return json;
	return {
		'shipping': json['shipping'] ?? undefined,
		'returns': json['returns'] ?? undefined,
		'payment': json['payment'] ?? undefined,
	};
}
export function CreateStorefrontSitePreviewResponseDataStorePoliciesToJSON(value?: CreateStorefrontSitePreviewResponseDataStorePolicies | null): any {
	if (value == null) return value;
	return {
		'shipping': value.shipping,
		'returns': value.returns,
		'payment': value.payment,
	};
}
