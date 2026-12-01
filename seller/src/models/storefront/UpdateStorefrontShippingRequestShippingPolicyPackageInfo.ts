export interface UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
	weightOz?: number;
	lengthIn?: number;
	widthIn?: number;
	heightIn?: number;
}
export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
	return UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
	if (json == null) return json;
	return {
		'weightOz': json['weightOz'] ?? undefined,
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyPackageInfo | null): any {
	if (value == null) return value;
	return {
		'weightOz': value.weightOz,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
	};
}
