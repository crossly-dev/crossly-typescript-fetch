export interface UpdateStorefrontSettingResponseDataStorePoliciesShipping {
	/** The preset the store picked, or null (= the seller's default). */
	presetId?: string | null;
	/** What the store resolves to: preset id / name / level. */
	resolvedPresetId?: string | null;
	resolvedPresetName?: string | null;
	level: UpdateStorefrontSettingResponseDataStorePoliciesShippingLevelEnum;
	body?: { [key: string]: any; } | null;
}
export enum UpdateStorefrontSettingResponseDataStorePoliciesShippingLevelEnum {
	Default = 'default',
	Override = 'override',
	Legacy = 'legacy',
	Listing = 'listing',
	Store = 'store',
	SellerDefault = 'seller_default'
}
export function UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON(json: any): UpdateStorefrontSettingResponseDataStorePoliciesShipping {
	return UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSONTyped(json, false);
}
export function UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseDataStorePoliciesShipping {
	if (json == null) return json;
	return {
		'presetId': json['presetId'] ?? undefined,
		'resolvedPresetId': json['resolvedPresetId'] ?? undefined,
		'resolvedPresetName': json['resolvedPresetName'] ?? undefined,
		'level': json['level'],
		'body': json['body'] ?? undefined,
	};
}
export function UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON(value?: UpdateStorefrontSettingResponseDataStorePoliciesShipping | null): any {
	if (value == null) return value;
	return {
		'presetId': value.presetId,
		'resolvedPresetId': value.resolvedPresetId,
		'resolvedPresetName': value.resolvedPresetName,
		'level': value.level,
		'body': value.body,
	};
}
