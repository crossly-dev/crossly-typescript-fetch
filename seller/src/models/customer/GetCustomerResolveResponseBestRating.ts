export interface GetCustomerResolveResponseBestRating {
	value: number;
	count?: number | null;
	platform: string;
}
export function GetCustomerResolveResponseBestRatingFromJSON(json: any): GetCustomerResolveResponseBestRating {
	return GetCustomerResolveResponseBestRatingFromJSONTyped(json, false);
}
export function GetCustomerResolveResponseBestRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseBestRating {
	if (json == null) return json;
	return {
		'value': json['value'],
		'count': json['count'] ?? undefined,
		'platform': json['platform'],
	};
}
export function GetCustomerResolveResponseBestRatingToJSON(value?: GetCustomerResolveResponseBestRating | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'count': value.count,
		'platform': value.platform,
	};
}
