import { exists } from '../../runtime.ts';
import { GetVaultMarketNavResponseHoldingsAdministratorMark, GetVaultMarketNavResponseHoldingsAdministratorMarkFromJSON, GetVaultMarketNavResponseHoldingsAdministratorMarkToJSON } from './GetVaultMarketNavResponseHoldingsAdministratorMark.ts';
import { GetVaultMarketNavResponseHoldingsBid, GetVaultMarketNavResponseHoldingsBidFromJSON, GetVaultMarketNavResponseHoldingsBidToJSON } from './GetVaultMarketNavResponseHoldingsBid.ts';
import { GetVaultMarketNavResponseHoldingsLiquidation, GetVaultMarketNavResponseHoldingsLiquidationFromJSON, GetVaultMarketNavResponseHoldingsLiquidationToJSON } from './GetVaultMarketNavResponseHoldingsLiquidation.ts';
import { GetVaultMarketNavResponseHoldingsMark, GetVaultMarketNavResponseHoldingsMarkFromJSON, GetVaultMarketNavResponseHoldingsMarkToJSON } from './GetVaultMarketNavResponseHoldingsMark.ts';
import { ReasonRequest, ReasonRequestFromJSON, ReasonRequestToJSON } from '../common/ReasonRequest.ts';
export interface GetVaultMarketNavResponseHoldings {
	bookKey: string;
	title: string;
	category?: string | null;
	grader?: string | null;
	units: number;
	sellableUnits: number;
	pledgedUnits: number;
	lentUnits: number;
	insuredValueCents?: number | null;
	mark: GetVaultMarketNavResponseHoldingsMark;
	asc820: ReasonRequest;
	markValueCents: number;
	bid: GetVaultMarketNavResponseHoldingsBid;
	liquidation: GetVaultMarketNavResponseHoldingsLiquidation;
	administratorMark?: GetVaultMarketNavResponseHoldingsAdministratorMark | null;
}
export function GetVaultMarketNavResponseHoldingsFromJSON(json: any): GetVaultMarketNavResponseHoldings {
	return GetVaultMarketNavResponseHoldingsFromJSONTyped(json, false);
}
export function GetVaultMarketNavResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldings {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'title': json['title'],
		'category': json['category'] ?? undefined,
		'grader': json['grader'] ?? undefined,
		'units': json['units'],
		'sellableUnits': json['sellableUnits'],
		'pledgedUnits': json['pledgedUnits'],
		'lentUnits': json['lentUnits'],
		'insuredValueCents': json['insuredValueCents'] ?? undefined,
		'mark': GetVaultMarketNavResponseHoldingsMarkFromJSON(json['mark']),
		'asc820': ReasonRequestFromJSON(json['asc820']),
		'markValueCents': json['markValueCents'],
		'bid': GetVaultMarketNavResponseHoldingsBidFromJSON(json['bid']),
		'liquidation': GetVaultMarketNavResponseHoldingsLiquidationFromJSON(json['liquidation']),
		'administratorMark': !exists(json, 'administratorMark') ? undefined : GetVaultMarketNavResponseHoldingsAdministratorMarkFromJSON(json['administratorMark']),
	};
}
export function GetVaultMarketNavResponseHoldingsToJSON(value?: GetVaultMarketNavResponseHoldings | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'title': value.title,
		'category': value.category,
		'grader': value.grader,
		'units': value.units,
		'sellableUnits': value.sellableUnits,
		'pledgedUnits': value.pledgedUnits,
		'lentUnits': value.lentUnits,
		'insuredValueCents': value.insuredValueCents,
		'mark': GetVaultMarketNavResponseHoldingsMarkToJSON(value.mark),
		'asc820': ReasonRequestToJSON(value.asc820),
		'markValueCents': value.markValueCents,
		'bid': GetVaultMarketNavResponseHoldingsBidToJSON(value.bid),
		'liquidation': GetVaultMarketNavResponseHoldingsLiquidationToJSON(value.liquidation),
		'administratorMark': GetVaultMarketNavResponseHoldingsAdministratorMarkToJSON(value.administratorMark),
	};
}
