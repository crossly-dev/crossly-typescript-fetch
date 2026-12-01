import { GetAnalyticDashboardResponseAvgSalePriceByPlatform, GetAnalyticDashboardResponseAvgSalePriceByPlatformFromJSON, GetAnalyticDashboardResponseAvgSalePriceByPlatformToJSON } from './GetAnalyticDashboardResponseAvgSalePriceByPlatform.ts';
import { GetAnalyticDashboardResponseCancelRate, GetAnalyticDashboardResponseCancelRateFromJSON, GetAnalyticDashboardResponseCancelRateToJSON } from './GetAnalyticDashboardResponseCancelRate.ts';
import { GetAnalyticDashboardResponsePeriod, GetAnalyticDashboardResponsePeriodFromJSON, GetAnalyticDashboardResponsePeriodToJSON } from './GetAnalyticDashboardResponsePeriod.ts';
import { GetAnalyticDashboardResponseRecentSales, GetAnalyticDashboardResponseRecentSalesFromJSON, GetAnalyticDashboardResponseRecentSalesToJSON } from './GetAnalyticDashboardResponseRecentSales.ts';
import { GetAnalyticDashboardResponseRevenue, GetAnalyticDashboardResponseRevenueFromJSON, GetAnalyticDashboardResponseRevenueToJSON } from './GetAnalyticDashboardResponseRevenue.ts';
import { GetAnalyticDashboardResponseRevenueByDay, GetAnalyticDashboardResponseRevenueByDayFromJSON, GetAnalyticDashboardResponseRevenueByDayToJSON } from './GetAnalyticDashboardResponseRevenueByDay.ts';
import { GetAnalyticDashboardResponseSalesByPlatform, GetAnalyticDashboardResponseSalesByPlatformFromJSON, GetAnalyticDashboardResponseSalesByPlatformToJSON } from './GetAnalyticDashboardResponseSalesByPlatform.ts';
import { GetAnalyticDashboardResponseSellThrough, GetAnalyticDashboardResponseSellThroughFromJSON, GetAnalyticDashboardResponseSellThroughToJSON } from './GetAnalyticDashboardResponseSellThrough.ts';
import { GetAnalyticDashboardResponseSellThroughCohort, GetAnalyticDashboardResponseSellThroughCohortFromJSON, GetAnalyticDashboardResponseSellThroughCohortToJSON } from './GetAnalyticDashboardResponseSellThroughCohort.ts';
import { GetAnalyticDashboardResponseTop5ItemsByRevenue, GetAnalyticDashboardResponseTop5ItemsByRevenueFromJSON, GetAnalyticDashboardResponseTop5ItemsByRevenueToJSON } from './GetAnalyticDashboardResponseTop5ItemsByRevenue.ts';
import { GetAnalyticDashboardResponseTopCategories, GetAnalyticDashboardResponseTopCategoriesFromJSON, GetAnalyticDashboardResponseTopCategoriesToJSON } from './GetAnalyticDashboardResponseTopCategories.ts';
export interface GetAnalyticDashboardResponse {
	revenue: GetAnalyticDashboardResponseRevenue;
	profit: GetAnalyticDashboardResponseRevenue;
	soldItemsCount: GetAnalyticDashboardResponseRevenue;
	/** "N sales pending details": in the period, not in revenue/profit/avg. */
	pendingDetailsCount: number;
	cancelledCount: GetAnalyticDashboardResponseRevenue;
	cancelRate: GetAnalyticDashboardResponseCancelRate;
	refundedAmount: GetAnalyticDashboardResponseRevenue;
	refundedCount: GetAnalyticDashboardResponseRevenue;
	listedItemsCount: GetAnalyticDashboardResponseRevenue;
	avgSalePrice: GetAnalyticDashboardResponseRevenue;
	/** 0–100 (legacy unit). The full cohort is `sellThroughCohort`. */
	sellThroughRate?: number | null;
	sellThrough: GetAnalyticDashboardResponseSellThrough;
	sellThroughCohort: GetAnalyticDashboardResponseSellThroughCohort;
	avgDaysToSell?: number | null;
	medianDaysToSell?: number | null;
	salesByPlatform: Array<GetAnalyticDashboardResponseSalesByPlatform>;
	avgSalePriceByPlatform: Array<GetAnalyticDashboardResponseAvgSalePriceByPlatform>;
	revenueByDay: Array<GetAnalyticDashboardResponseRevenueByDay>;
	topCategories: Array<GetAnalyticDashboardResponseTopCategories>;
	topSubcategories: Array<GetAnalyticDashboardResponseTopCategories>;
	topBrands: Array<GetAnalyticDashboardResponseTopCategories>;
	top5ItemsByRevenue: Array<GetAnalyticDashboardResponseTop5ItemsByRevenue>;
	recentSales: Array<GetAnalyticDashboardResponseRecentSales>;
	availableLabels: Array<string>;
	period: GetAnalyticDashboardResponsePeriod;
}
export function GetAnalyticDashboardResponseFromJSON(json: any): GetAnalyticDashboardResponse {
	return GetAnalyticDashboardResponseFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponse {
	if (json == null) return json;
	return {
		'revenue': GetAnalyticDashboardResponseRevenueFromJSON(json['revenue']),
		'profit': GetAnalyticDashboardResponseRevenueFromJSON(json['profit']),
		'soldItemsCount': GetAnalyticDashboardResponseRevenueFromJSON(json['soldItemsCount']),
		'pendingDetailsCount': json['pendingDetailsCount'],
		'cancelledCount': GetAnalyticDashboardResponseRevenueFromJSON(json['cancelledCount']),
		'cancelRate': GetAnalyticDashboardResponseCancelRateFromJSON(json['cancelRate']),
		'refundedAmount': GetAnalyticDashboardResponseRevenueFromJSON(json['refundedAmount']),
		'refundedCount': GetAnalyticDashboardResponseRevenueFromJSON(json['refundedCount']),
		'listedItemsCount': GetAnalyticDashboardResponseRevenueFromJSON(json['listedItemsCount']),
		'avgSalePrice': GetAnalyticDashboardResponseRevenueFromJSON(json['avgSalePrice']),
		'sellThroughRate': json['sellThroughRate'] ?? undefined,
		'sellThrough': GetAnalyticDashboardResponseSellThroughFromJSON(json['sellThrough']),
		'sellThroughCohort': GetAnalyticDashboardResponseSellThroughCohortFromJSON(json['sellThroughCohort']),
		'avgDaysToSell': json['avgDaysToSell'] ?? undefined,
		'medianDaysToSell': json['medianDaysToSell'] ?? undefined,
		'salesByPlatform': ((json['salesByPlatform'] as Array<any>).map(GetAnalyticDashboardResponseSalesByPlatformFromJSON)),
		'avgSalePriceByPlatform': ((json['avgSalePriceByPlatform'] as Array<any>).map(GetAnalyticDashboardResponseAvgSalePriceByPlatformFromJSON)),
		'revenueByDay': ((json['revenueByDay'] as Array<any>).map(GetAnalyticDashboardResponseRevenueByDayFromJSON)),
		'topCategories': ((json['topCategories'] as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesFromJSON)),
		'topSubcategories': ((json['topSubcategories'] as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesFromJSON)),
		'topBrands': ((json['topBrands'] as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesFromJSON)),
		'top5ItemsByRevenue': ((json['top5ItemsByRevenue'] as Array<any>).map(GetAnalyticDashboardResponseTop5ItemsByRevenueFromJSON)),
		'recentSales': ((json['recentSales'] as Array<any>).map(GetAnalyticDashboardResponseRecentSalesFromJSON)),
		'availableLabels': json['availableLabels'],
		'period': GetAnalyticDashboardResponsePeriodFromJSON(json['period']),
	};
}
export function GetAnalyticDashboardResponseToJSON(value?: GetAnalyticDashboardResponse | null): any {
	if (value == null) return value;
	return {
		'revenue': GetAnalyticDashboardResponseRevenueToJSON(value.revenue),
		'profit': GetAnalyticDashboardResponseRevenueToJSON(value.profit),
		'soldItemsCount': GetAnalyticDashboardResponseRevenueToJSON(value.soldItemsCount),
		'pendingDetailsCount': value.pendingDetailsCount,
		'cancelledCount': GetAnalyticDashboardResponseRevenueToJSON(value.cancelledCount),
		'cancelRate': GetAnalyticDashboardResponseCancelRateToJSON(value.cancelRate),
		'refundedAmount': GetAnalyticDashboardResponseRevenueToJSON(value.refundedAmount),
		'refundedCount': GetAnalyticDashboardResponseRevenueToJSON(value.refundedCount),
		'listedItemsCount': GetAnalyticDashboardResponseRevenueToJSON(value.listedItemsCount),
		'avgSalePrice': GetAnalyticDashboardResponseRevenueToJSON(value.avgSalePrice),
		'sellThroughRate': value.sellThroughRate,
		'sellThrough': GetAnalyticDashboardResponseSellThroughToJSON(value.sellThrough),
		'sellThroughCohort': GetAnalyticDashboardResponseSellThroughCohortToJSON(value.sellThroughCohort),
		'avgDaysToSell': value.avgDaysToSell,
		'medianDaysToSell': value.medianDaysToSell,
		'salesByPlatform': ((value.salesByPlatform as Array<any>).map(GetAnalyticDashboardResponseSalesByPlatformToJSON)),
		'avgSalePriceByPlatform': ((value.avgSalePriceByPlatform as Array<any>).map(GetAnalyticDashboardResponseAvgSalePriceByPlatformToJSON)),
		'revenueByDay': ((value.revenueByDay as Array<any>).map(GetAnalyticDashboardResponseRevenueByDayToJSON)),
		'topCategories': ((value.topCategories as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesToJSON)),
		'topSubcategories': ((value.topSubcategories as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesToJSON)),
		'topBrands': ((value.topBrands as Array<any>).map(GetAnalyticDashboardResponseTopCategoriesToJSON)),
		'top5ItemsByRevenue': ((value.top5ItemsByRevenue as Array<any>).map(GetAnalyticDashboardResponseTop5ItemsByRevenueToJSON)),
		'recentSales': ((value.recentSales as Array<any>).map(GetAnalyticDashboardResponseRecentSalesToJSON)),
		'availableLabels': value.availableLabels,
		'period': GetAnalyticDashboardResponsePeriodToJSON(value.period),
	};
}
