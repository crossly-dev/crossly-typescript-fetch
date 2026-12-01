export interface GetDiscountOfferRuleResponseDataRulesPlatforms {
	platform: GetDiscountOfferRuleResponseDataRulesPlatformsPlatformEnum;
	enabled: boolean;
	/** The seller's own floor on the percent for this marketplace; never under the marketplace's minimum. */
	minPercent?: number | null;
}
export enum GetDiscountOfferRuleResponseDataRulesPlatformsPlatformEnum {
	Ebay = 'ebay',
	Poshmark = 'poshmark',
	Mercari = 'mercari',
	Depop = 'depop',
	Grailed = 'grailed',
	Vestiaire = 'vestiaire',
	Crossly = 'crossly'
}
export function GetDiscountOfferRuleResponseDataRulesPlatformsFromJSON(json: any): GetDiscountOfferRuleResponseDataRulesPlatforms {
	return GetDiscountOfferRuleResponseDataRulesPlatformsFromJSONTyped(json, false);
}
export function GetDiscountOfferRuleResponseDataRulesPlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataRulesPlatforms {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'enabled': json['enabled'],
		'minPercent': json['minPercent'] ?? undefined,
	};
}
export function GetDiscountOfferRuleResponseDataRulesPlatformsToJSON(value?: GetDiscountOfferRuleResponseDataRulesPlatforms | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'enabled': value.enabled,
		'minPercent': value.minPercent,
	};
}
