export interface ListBrandingDropsItemConfigLimitsBotProtection {
	queue: boolean;
	captcha: boolean;
	ratePerMinute?: number | null;
}
export function ListBrandingDropsItemConfigLimitsBotProtectionFromJSON(json: any): ListBrandingDropsItemConfigLimitsBotProtection {
	return ListBrandingDropsItemConfigLimitsBotProtectionFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigLimitsBotProtectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigLimitsBotProtection {
	if (json == null) return json;
	return {
		'queue': json['queue'],
		'captcha': json['captcha'],
		'ratePerMinute': json['ratePerMinute'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigLimitsBotProtectionToJSON(value?: ListBrandingDropsItemConfigLimitsBotProtection | null): any {
	if (value == null) return value;
	return {
		'queue': value.queue,
		'captcha': value.captcha,
		'ratePerMinute': value.ratePerMinute,
	};
}
