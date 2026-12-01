import { GetBuyerVaultMarketOptionRiskResponseScenarioGrid, GetBuyerVaultMarketOptionRiskResponseScenarioGridFromJSON, GetBuyerVaultMarketOptionRiskResponseScenarioGridToJSON } from './GetBuyerVaultMarketOptionRiskResponseScenarioGrid.ts';
import { GetBuyerVaultMarketOptionRiskResponseScenarioRanges, GetBuyerVaultMarketOptionRiskResponseScenarioRangesFromJSON, GetBuyerVaultMarketOptionRiskResponseScenarioRangesToJSON } from './GetBuyerVaultMarketOptionRiskResponseScenarioRanges.ts';
export interface GetBuyerVaultMarketOptionRiskResponseScenario {
	pnlCents: number;
	betaWeightedPnlCents?: number | null;
	grid: Array<GetBuyerVaultMarketOptionRiskResponseScenarioGrid>;
	ranges: GetBuyerVaultMarketOptionRiskResponseScenarioRanges;
	priceShift: number;
	volShift: number;
	daysForward: number;
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseScenario {
	return GetBuyerVaultMarketOptionRiskResponseScenarioFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseScenario {
	if (json == null) return json;
	return {
		'pnlCents': json['pnlCents'],
		'betaWeightedPnlCents': json['betaWeightedPnlCents'] ?? undefined,
		'grid': ((json['grid'] as Array<any>).map(GetBuyerVaultMarketOptionRiskResponseScenarioGridFromJSON)),
		'ranges': GetBuyerVaultMarketOptionRiskResponseScenarioRangesFromJSON(json['ranges']),
		'priceShift': json['priceShift'],
		'volShift': json['volShift'],
		'daysForward': json['daysForward'],
	};
}
export function GetBuyerVaultMarketOptionRiskResponseScenarioToJSON(value?: GetBuyerVaultMarketOptionRiskResponseScenario | null): any {
	if (value == null) return value;
	return {
		'pnlCents': value.pnlCents,
		'betaWeightedPnlCents': value.betaWeightedPnlCents,
		'grid': ((value.grid as Array<any>).map(GetBuyerVaultMarketOptionRiskResponseScenarioGridToJSON)),
		'ranges': GetBuyerVaultMarketOptionRiskResponseScenarioRangesToJSON(value.ranges),
		'priceShift': value.priceShift,
		'volShift': value.volShift,
		'daysForward': value.daysForward,
	};
}
