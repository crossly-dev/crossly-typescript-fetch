export interface GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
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
	type: string;
	size: GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeSizeEnum;
	sizeLabel: string;
}
export enum GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeSizeEnum {
	Under500 = 'under_500',
	_5002500 = '500_2500',
	_250010000 = '2500_10000',
	_10000Plus = '10000_plus'
}
export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSON(json: any): GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
	return GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSONTyped(json, false);
}
export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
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
		'type': json['type'],
		'size': json['size'],
		'sizeLabel': json['sizeLabel'],
	};
}
export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeToJSON(value?: GetVaultMarketExecutionQualityResponseByOrderTypeAndSize | null): any {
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
		'type': value.type,
		'size': value.size,
		'sizeLabel': value.sizeLabel,
	};
}
