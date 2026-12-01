import { GetVaultMarketHealthResponseConcentration, GetVaultMarketHealthResponseConcentrationFromJSON, GetVaultMarketHealthResponseConcentrationToJSON } from './GetVaultMarketHealthResponseConcentration.ts';
import { GetVaultMarketHealthResponseHedges, GetVaultMarketHealthResponseHedgesFromJSON, GetVaultMarketHealthResponseHedgesToJSON } from './GetVaultMarketHealthResponseHedges.ts';
import { GetVaultMarketHealthResponseItems, GetVaultMarketHealthResponseItemsFromJSON, GetVaultMarketHealthResponseItemsToJSON } from './GetVaultMarketHealthResponseItems.ts';
import { GetVaultMarketHealthResponseLiquidity, GetVaultMarketHealthResponseLiquidityFromJSON, GetVaultMarketHealthResponseLiquidityToJSON } from './GetVaultMarketHealthResponseLiquidity.ts';
import { GetVaultMarketHealthResponseMarks, GetVaultMarketHealthResponseMarksFromJSON, GetVaultMarketHealthResponseMarksToJSON } from './GetVaultMarketHealthResponseMarks.ts';
import { GetVaultMarketHealthResponseStress, GetVaultMarketHealthResponseStressFromJSON, GetVaultMarketHealthResponseStressToJSON } from './GetVaultMarketHealthResponseStress.ts';
import { GetVaultMarketHealthResponseTotals, GetVaultMarketHealthResponseTotalsFromJSON, GetVaultMarketHealthResponseTotalsToJSON } from './GetVaultMarketHealthResponseTotals.ts';
export interface GetVaultMarketHealthResponse {
	asOf: string;
	disclosure: string;
	totals: GetVaultMarketHealthResponseTotals;
	concentration: GetVaultMarketHealthResponseConcentration;
	liquidity: GetVaultMarketHealthResponseLiquidity;
	stress: GetVaultMarketHealthResponseStress;
	marks: GetVaultMarketHealthResponseMarks;
	notes: Array<string>;
	/** The items a what-if can be run on, largest first. */
	items: Array<GetVaultMarketHealthResponseItems>;
	hedges: GetVaultMarketHealthResponseHedges;
}
export function GetVaultMarketHealthResponseFromJSON(json: any): GetVaultMarketHealthResponse {
	return GetVaultMarketHealthResponseFromJSONTyped(json, false);
}
export function GetVaultMarketHealthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponse {
	if (json == null) return json;
	return {
		'asOf': json['asOf'],
		'disclosure': json['disclosure'],
		'totals': GetVaultMarketHealthResponseTotalsFromJSON(json['totals']),
		'concentration': GetVaultMarketHealthResponseConcentrationFromJSON(json['concentration']),
		'liquidity': GetVaultMarketHealthResponseLiquidityFromJSON(json['liquidity']),
		'stress': GetVaultMarketHealthResponseStressFromJSON(json['stress']),
		'marks': GetVaultMarketHealthResponseMarksFromJSON(json['marks']),
		'notes': json['notes'],
		'items': ((json['items'] as Array<any>).map(GetVaultMarketHealthResponseItemsFromJSON)),
		'hedges': GetVaultMarketHealthResponseHedgesFromJSON(json['hedges']),
	};
}
export function GetVaultMarketHealthResponseToJSON(value?: GetVaultMarketHealthResponse | null): any {
	if (value == null) return value;
	return {
		'asOf': value.asOf,
		'disclosure': value.disclosure,
		'totals': GetVaultMarketHealthResponseTotalsToJSON(value.totals),
		'concentration': GetVaultMarketHealthResponseConcentrationToJSON(value.concentration),
		'liquidity': GetVaultMarketHealthResponseLiquidityToJSON(value.liquidity),
		'stress': GetVaultMarketHealthResponseStressToJSON(value.stress),
		'marks': GetVaultMarketHealthResponseMarksToJSON(value.marks),
		'notes': value.notes,
		'items': ((value.items as Array<any>).map(GetVaultMarketHealthResponseItemsToJSON)),
		'hedges': GetVaultMarketHealthResponseHedgesToJSON(value.hedges),
	};
}
