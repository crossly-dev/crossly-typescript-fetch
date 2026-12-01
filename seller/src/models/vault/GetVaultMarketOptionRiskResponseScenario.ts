import { GetVaultMarketOptionRiskResponseScenarioGrid, GetVaultMarketOptionRiskResponseScenarioGridFromJSON, GetVaultMarketOptionRiskResponseScenarioGridToJSON } from './GetVaultMarketOptionRiskResponseScenarioGrid.ts';
import { GetVaultMarketOptionRiskResponseScenarioRanges, GetVaultMarketOptionRiskResponseScenarioRangesFromJSON, GetVaultMarketOptionRiskResponseScenarioRangesToJSON } from './GetVaultMarketOptionRiskResponseScenarioRanges.ts';
export interface GetVaultMarketOptionRiskResponseScenario {
	pnlCents: number;
	betaWeightedPnlCents?: number | null;
	grid: Array<GetVaultMarketOptionRiskResponseScenarioGrid>;
	ranges: GetVaultMarketOptionRiskResponseScenarioRanges;
	priceShift: number;
	volShift: number;
	daysForward: number;
}
export function GetVaultMarketOptionRiskResponseScenarioFromJSON(json: any): GetVaultMarketOptionRiskResponseScenario {
	return GetVaultMarketOptionRiskResponseScenarioFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRiskResponseScenarioFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponseScenario {
	if (json == null) return json;
	return {
		'pnlCents': json['pnlCents'],
		'betaWeightedPnlCents': json['betaWeightedPnlCents'] ?? undefined,
		'grid': ((json['grid'] as Array<any>).map(GetVaultMarketOptionRiskResponseScenarioGridFromJSON)),
		'ranges': GetVaultMarketOptionRiskResponseScenarioRangesFromJSON(json['ranges']),
		'priceShift': json['priceShift'],
		'volShift': json['volShift'],
		'daysForward': json['daysForward'],
	};
}
export function GetVaultMarketOptionRiskResponseScenarioToJSON(value?: GetVaultMarketOptionRiskResponseScenario | null): any {
	if (value == null) return value;
	return {
		'pnlCents': value.pnlCents,
		'betaWeightedPnlCents': value.betaWeightedPnlCents,
		'grid': ((value.grid as Array<any>).map(GetVaultMarketOptionRiskResponseScenarioGridToJSON)),
		'ranges': GetVaultMarketOptionRiskResponseScenarioRangesToJSON(value.ranges),
		'priceShift': value.priceShift,
		'volShift': value.volShift,
		'daysForward': value.daysForward,
	};
}
