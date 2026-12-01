export interface GetAnalyticBookkeepingResponseMonthlyPL {
	month: number;
	revenue: number;
	cogs: number;
	platformFees: number;
	shippingCosts: number;
	/** Mileage and manual expenses. */
	otherExpenses: number;
	netProfit: number;
}
export function GetAnalyticBookkeepingResponseMonthlyPLFromJSON(json: any): GetAnalyticBookkeepingResponseMonthlyPL {
	return GetAnalyticBookkeepingResponseMonthlyPLFromJSONTyped(json, false);
}
export function GetAnalyticBookkeepingResponseMonthlyPLFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBookkeepingResponseMonthlyPL {
	if (json == null) return json;
	return {
		'month': json['month'],
		'revenue': json['revenue'],
		'cogs': json['cogs'],
		'platformFees': json['platformFees'],
		'shippingCosts': json['shippingCosts'],
		'otherExpenses': json['otherExpenses'],
		'netProfit': json['netProfit'],
	};
}
export function GetAnalyticBookkeepingResponseMonthlyPLToJSON(value?: GetAnalyticBookkeepingResponseMonthlyPL | null): any {
	if (value == null) return value;
	return {
		'month': value.month,
		'revenue': value.revenue,
		'cogs': value.cogs,
		'platformFees': value.platformFees,
		'shippingCosts': value.shippingCosts,
		'otherExpenses': value.otherExpenses,
		'netProfit': value.netProfit,
	};
}
