export interface UpdateBrandingEventSettingRequest {
	config: { [key: string]: any; };
	tiers?: Array<any>;
}
export function UpdateBrandingEventSettingRequestFromJSON(json: any): UpdateBrandingEventSettingRequest {
	return UpdateBrandingEventSettingRequestFromJSONTyped(json, false);
}
export function UpdateBrandingEventSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingEventSettingRequest {
	if (json == null) return json;
	return {
		'config': json['config'],
		'tiers': json['tiers'] ?? undefined,
	};
}
export function UpdateBrandingEventSettingRequestToJSON(value?: UpdateBrandingEventSettingRequest | null): any {
	if (value == null) return value;
	return {
		'config': value.config,
		'tiers': value.tiers,
	};
}
