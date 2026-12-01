import { ListVaultMarketGradeToVaultItemGatesGradingRuns, ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON, ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON } from './ListVaultMarketGradeToVaultItemGatesGradingRuns.ts';
import { ListVaultMarketLocateMineItemCollateral, ListVaultMarketLocateMineItemCollateralFromJSON, ListVaultMarketLocateMineItemCollateralToJSON } from './ListVaultMarketLocateMineItemCollateral.ts';
export interface GetVaultMarketLocateResponse {
	bookKey: string;
	requested: number;
	available: number;
	lendable: number;
	heldByOthers: number;
	onLoan: number;
	vaultStock: number;
	aprBps?: number | null;
	indicative: boolean;
	collateral: ListVaultMarketLocateMineItemCollateral;
	holdMinutes: number;
	recallable: boolean;
	lending: ListVaultMarketGradeToVaultItemGatesGradingRuns;
}
export function GetVaultMarketLocateResponseFromJSON(json: any): GetVaultMarketLocateResponse {
	return GetVaultMarketLocateResponseFromJSONTyped(json, false);
}
export function GetVaultMarketLocateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLocateResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'requested': json['requested'],
		'available': json['available'],
		'lendable': json['lendable'],
		'heldByOthers': json['heldByOthers'],
		'onLoan': json['onLoan'],
		'vaultStock': json['vaultStock'],
		'aprBps': json['aprBps'] ?? undefined,
		'indicative': json['indicative'],
		'collateral': ListVaultMarketLocateMineItemCollateralFromJSON(json['collateral']),
		'holdMinutes': json['holdMinutes'],
		'recallable': json['recallable'],
		'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsFromJSON(json['lending']),
	};
}
export function GetVaultMarketLocateResponseToJSON(value?: GetVaultMarketLocateResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'requested': value.requested,
		'available': value.available,
		'lendable': value.lendable,
		'heldByOthers': value.heldByOthers,
		'onLoan': value.onLoan,
		'vaultStock': value.vaultStock,
		'aprBps': value.aprBps,
		'indicative': value.indicative,
		'collateral': ListVaultMarketLocateMineItemCollateralToJSON(value.collateral),
		'holdMinutes': value.holdMinutes,
		'recallable': value.recallable,
		'lending': ListVaultMarketGradeToVaultItemGatesGradingRunsToJSON(value.lending),
	};
}
