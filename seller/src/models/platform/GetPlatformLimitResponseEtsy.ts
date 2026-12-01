export interface GetPlatformLimitResponseEtsy {
	platform: string;
	listingsThisMonth: number;
	costSoFarUsd: number;
	perListingFeeUsd: number;
	periodStart: string;
}
export function GetPlatformLimitResponseEtsyFromJSON(json: any): GetPlatformLimitResponseEtsy {
	return GetPlatformLimitResponseEtsyFromJSONTyped(json, false);
}
export function GetPlatformLimitResponseEtsyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPlatformLimitResponseEtsy {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'listingsThisMonth': json['listingsThisMonth'],
		'costSoFarUsd': json['costSoFarUsd'],
		'perListingFeeUsd': json['perListingFeeUsd'],
		'periodStart': json['periodStart'],
	};
}
export function GetPlatformLimitResponseEtsyToJSON(value?: GetPlatformLimitResponseEtsy | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'listingsThisMonth': value.listingsThisMonth,
		'costSoFarUsd': value.costSoFarUsd,
		'perListingFeeUsd': value.perListingFeeUsd,
		'periodStart': value.periodStart,
	};
}
