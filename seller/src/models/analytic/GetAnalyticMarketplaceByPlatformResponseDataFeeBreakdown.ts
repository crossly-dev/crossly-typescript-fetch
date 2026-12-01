export interface GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown {
	feesCents: number;
	shippingCostCents: number;
	shippingChargedCents: number;
	refundsCents: number;
	cogsCents: number;
}
export function GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown {
	return GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown {
	if (json == null) return json;
	return {
		'feesCents': json['feesCents'],
		'shippingCostCents': json['shippingCostCents'],
		'shippingChargedCents': json['shippingChargedCents'],
		'refundsCents': json['refundsCents'],
		'cogsCents': json['cogsCents'],
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdownToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataFeeBreakdown | null): any {
	if (value == null) return value;
	return {
		'feesCents': value.feesCents,
		'shippingCostCents': value.shippingCostCents,
		'shippingChargedCents': value.shippingChargedCents,
		'refundsCents': value.refundsCents,
		'cogsCents': value.cogsCents,
	};
}
