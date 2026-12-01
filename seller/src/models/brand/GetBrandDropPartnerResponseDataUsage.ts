export interface GetBrandDropPartnerResponseDataUsage {
	usedThisMonth: number;
	maxDropsPerMonth: number;
}
export function GetBrandDropPartnerResponseDataUsageFromJSON(json: any): GetBrandDropPartnerResponseDataUsage {
	return GetBrandDropPartnerResponseDataUsageFromJSONTyped(json, false);
}
export function GetBrandDropPartnerResponseDataUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseDataUsage {
	if (json == null) return json;
	return {
		'usedThisMonth': json['usedThisMonth'],
		'maxDropsPerMonth': json['maxDropsPerMonth'],
	};
}
export function GetBrandDropPartnerResponseDataUsageToJSON(value?: GetBrandDropPartnerResponseDataUsage | null): any {
	if (value == null) return value;
	return {
		'usedThisMonth': value.usedThisMonth,
		'maxDropsPerMonth': value.maxDropsPerMonth,
	};
}
