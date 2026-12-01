import { GetBuyerVaultMarketShareResponseHoldingsSeries, GetBuyerVaultMarketShareResponseHoldingsSeriesFromJSON, GetBuyerVaultMarketShareResponseHoldingsSeriesToJSON } from './GetBuyerVaultMarketShareResponseHoldingsSeries.ts';
export interface GetBuyerVaultMarketShareResponseHoldings {
	series: GetBuyerVaultMarketShareResponseHoldingsSeries;
	shares: number;
	costCents: number;
	priceCents: number;
	impliedValueCents: number;
	unrealizedCents: number;
	firstAcquiredAt?: string | null;
	jointVaultId?: string | null;
}
export function GetBuyerVaultMarketShareResponseHoldingsFromJSON(json: any): GetBuyerVaultMarketShareResponseHoldings {
	return GetBuyerVaultMarketShareResponseHoldingsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseHoldings {
	if (json == null) return json;
	return {
		'series': GetBuyerVaultMarketShareResponseHoldingsSeriesFromJSON(json['series']),
		'shares': json['shares'],
		'costCents': json['costCents'],
		'priceCents': json['priceCents'],
		'impliedValueCents': json['impliedValueCents'],
		'unrealizedCents': json['unrealizedCents'],
		'firstAcquiredAt': json['firstAcquiredAt'] ?? undefined,
		'jointVaultId': json['jointVaultId'] ?? undefined,
	};
}
export function GetBuyerVaultMarketShareResponseHoldingsToJSON(value?: GetBuyerVaultMarketShareResponseHoldings | null): any {
	if (value == null) return value;
	return {
		'series': GetBuyerVaultMarketShareResponseHoldingsSeriesToJSON(value.series),
		'shares': value.shares,
		'costCents': value.costCents,
		'priceCents': value.priceCents,
		'impliedValueCents': value.impliedValueCents,
		'unrealizedCents': value.unrealizedCents,
		'firstAcquiredAt': value.firstAcquiredAt,
		'jointVaultId': value.jointVaultId,
	};
}
