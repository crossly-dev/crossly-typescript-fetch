import { GetVaultMarketShareMeResponseHoldingsSeries, GetVaultMarketShareMeResponseHoldingsSeriesFromJSON, GetVaultMarketShareMeResponseHoldingsSeriesToJSON } from './GetVaultMarketShareMeResponseHoldingsSeries.ts';
export interface GetVaultMarketShareMeResponseHoldings {
	series: GetVaultMarketShareMeResponseHoldingsSeries;
	shares: number;
	costCents: number;
	priceCents: number;
	impliedValueCents: number;
	unrealizedCents: number;
	firstAcquiredAt?: string | null;
	jointVaultId?: string | null;
}
export function GetVaultMarketShareMeResponseHoldingsFromJSON(json: any): GetVaultMarketShareMeResponseHoldings {
	return GetVaultMarketShareMeResponseHoldingsFromJSONTyped(json, false);
}
export function GetVaultMarketShareMeResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseHoldings {
	if (json == null) return json;
	return {
		'series': GetVaultMarketShareMeResponseHoldingsSeriesFromJSON(json['series']),
		'shares': json['shares'],
		'costCents': json['costCents'],
		'priceCents': json['priceCents'],
		'impliedValueCents': json['impliedValueCents'],
		'unrealizedCents': json['unrealizedCents'],
		'firstAcquiredAt': json['firstAcquiredAt'] ?? undefined,
		'jointVaultId': json['jointVaultId'] ?? undefined,
	};
}
export function GetVaultMarketShareMeResponseHoldingsToJSON(value?: GetVaultMarketShareMeResponseHoldings | null): any {
	if (value == null) return value;
	return {
		'series': GetVaultMarketShareMeResponseHoldingsSeriesToJSON(value.series),
		'shares': value.shares,
		'costCents': value.costCents,
		'priceCents': value.priceCents,
		'impliedValueCents': value.impliedValueCents,
		'unrealizedCents': value.unrealizedCents,
		'firstAcquiredAt': value.firstAcquiredAt,
		'jointVaultId': value.jointVaultId,
	};
}
