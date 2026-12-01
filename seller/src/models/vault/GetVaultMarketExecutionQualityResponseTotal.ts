export interface GetVaultMarketExecutionQualityResponseTotal {
	orders: number;
	unitsOrdered: number;
	unitsFilled: number;
	fillRateBps?: number | null;
	medianTimeToFirstFillMs?: number | null;
	avgEffectiveSpreadBps?: number | null;
	avgQuotedSpreadBps?: number | null;
	effectiveOverQuoted?: number | null;
	avgShortfallBps?: number | null;
	measuredSpreads: number;
}
export function GetVaultMarketExecutionQualityResponseTotalFromJSON(json: any): GetVaultMarketExecutionQualityResponseTotal {
	return GetVaultMarketExecutionQualityResponseTotalFromJSONTyped(json, false);
}
export function GetVaultMarketExecutionQualityResponseTotalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketExecutionQualityResponseTotal {
	if (json == null) return json;
	return {
		'orders': json['orders'],
		'unitsOrdered': json['unitsOrdered'],
		'unitsFilled': json['unitsFilled'],
		'fillRateBps': json['fillRateBps'] ?? undefined,
		'medianTimeToFirstFillMs': json['medianTimeToFirstFillMs'] ?? undefined,
		'avgEffectiveSpreadBps': json['avgEffectiveSpreadBps'] ?? undefined,
		'avgQuotedSpreadBps': json['avgQuotedSpreadBps'] ?? undefined,
		'effectiveOverQuoted': json['effectiveOverQuoted'] ?? undefined,
		'avgShortfallBps': json['avgShortfallBps'] ?? undefined,
		'measuredSpreads': json['measuredSpreads'],
	};
}
export function GetVaultMarketExecutionQualityResponseTotalToJSON(value?: GetVaultMarketExecutionQualityResponseTotal | null): any {
	if (value == null) return value;
	return {
		'orders': value.orders,
		'unitsOrdered': value.unitsOrdered,
		'unitsFilled': value.unitsFilled,
		'fillRateBps': value.fillRateBps,
		'medianTimeToFirstFillMs': value.medianTimeToFirstFillMs,
		'avgEffectiveSpreadBps': value.avgEffectiveSpreadBps,
		'avgQuotedSpreadBps': value.avgQuotedSpreadBps,
		'effectiveOverQuoted': value.effectiveOverQuoted,
		'avgShortfallBps': value.avgShortfallBps,
		'measuredSpreads': value.measuredSpreads,
	};
}
