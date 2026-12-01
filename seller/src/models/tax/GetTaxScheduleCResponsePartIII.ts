import { GetBookResponseDataCogsDetailSnapshotCoverage, GetBookResponseDataCogsDetailSnapshotCoverageFromJSON, GetBookResponseDataCogsDetailSnapshotCoverageToJSON } from '../book/GetBookResponseDataCogsDetailSnapshotCoverage.ts';
/** Part III: lines 35, 36, 41, 42 (null = unknown, never 0). Line 4 = line42CostOfGoodsSold. */
export interface GetTaxScheduleCResponsePartIII {
	line35BeginningInventory?: number | null;
	line36Purchases: number;
	line41EndingInventory?: number | null;
	/** What the books deduct, = line 4: accrual Σ cost of the units sold + write-offs; cash the inventory bought. */
	line42CostOfGoodsSold: number;
	/** Lines 35 + 36 − 41 when both snapshots exist, for comparison. */
	derivedCostOfGoodsSold?: number | null;
	soldWithoutCost: number;
	snapshotCoverage: GetBookResponseDataCogsDetailSnapshotCoverage;
}
export function GetTaxScheduleCResponsePartIIIFromJSON(json: any): GetTaxScheduleCResponsePartIII {
	return GetTaxScheduleCResponsePartIIIFromJSONTyped(json, false);
}
export function GetTaxScheduleCResponsePartIIIFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponsePartIII {
	if (json == null) return json;
	return {
		'line35BeginningInventory': json['line35BeginningInventory'] ?? undefined,
		'line36Purchases': json['line36Purchases'],
		'line41EndingInventory': json['line41EndingInventory'] ?? undefined,
		'line42CostOfGoodsSold': json['line42CostOfGoodsSold'],
		'derivedCostOfGoodsSold': json['derivedCostOfGoodsSold'] ?? undefined,
		'soldWithoutCost': json['soldWithoutCost'],
		'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageFromJSON(json['snapshotCoverage']),
	};
}
export function GetTaxScheduleCResponsePartIIIToJSON(value?: GetTaxScheduleCResponsePartIII | null): any {
	if (value == null) return value;
	return {
		'line35BeginningInventory': value.line35BeginningInventory,
		'line36Purchases': value.line36Purchases,
		'line41EndingInventory': value.line41EndingInventory,
		'line42CostOfGoodsSold': value.line42CostOfGoodsSold,
		'derivedCostOfGoodsSold': value.derivedCostOfGoodsSold,
		'soldWithoutCost': value.soldWithoutCost,
		'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageToJSON(value.snapshotCoverage),
	};
}
