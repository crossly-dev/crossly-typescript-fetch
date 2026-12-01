/** The currency prices go out in, and when it had to fall back to USD, the one asked for. */
export interface GetProductFeedReportResponseCurrency {
	code: string;
	rate: number;
	asOf?: string | null;
	fallbackFrom?: string | null;
}
export function GetProductFeedReportResponseCurrencyFromJSON(json: any): GetProductFeedReportResponseCurrency {
	return GetProductFeedReportResponseCurrencyFromJSONTyped(json, false);
}
export function GetProductFeedReportResponseCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseCurrency {
	if (json == null) return json;
	return {
		'code': json['code'],
		'rate': json['rate'],
		'asOf': json['asOf'] ?? undefined,
		'fallbackFrom': json['fallbackFrom'] ?? undefined,
	};
}
export function GetProductFeedReportResponseCurrencyToJSON(value?: GetProductFeedReportResponseCurrency | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'rate': value.rate,
		'asOf': value.asOf,
		'fallbackFrom': value.fallbackFrom,
	};
}
