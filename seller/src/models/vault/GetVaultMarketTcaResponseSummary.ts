export interface GetVaultMarketTcaResponseSummary {
	orders: number;
	unitsOrdered: number;
	unitsFilled: number;
	avgShortfallBps?: number | null;
	avgSlippageVsMidBps?: number | null;
	avgEffectiveSpreadBps?: number | null;
}
export function GetVaultMarketTcaResponseSummaryFromJSON(json: any): GetVaultMarketTcaResponseSummary {
	return GetVaultMarketTcaResponseSummaryFromJSONTyped(json, false);
}
export function GetVaultMarketTcaResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponseSummary {
	if (json == null) return json;
	return {
		'orders': json['orders'],
		'unitsOrdered': json['unitsOrdered'],
		'unitsFilled': json['unitsFilled'],
		'avgShortfallBps': json['avgShortfallBps'] ?? undefined,
		'avgSlippageVsMidBps': json['avgSlippageVsMidBps'] ?? undefined,
		'avgEffectiveSpreadBps': json['avgEffectiveSpreadBps'] ?? undefined,
	};
}
export function GetVaultMarketTcaResponseSummaryToJSON(value?: GetVaultMarketTcaResponseSummary | null): any {
	if (value == null) return value;
	return {
		'orders': value.orders,
		'unitsOrdered': value.unitsOrdered,
		'unitsFilled': value.unitsFilled,
		'avgShortfallBps': value.avgShortfallBps,
		'avgSlippageVsMidBps': value.avgSlippageVsMidBps,
		'avgEffectiveSpreadBps': value.avgEffectiveSpreadBps,
	};
}
