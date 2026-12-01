import { GetBookResponseDataCogsDetailSnapshotCoverage, GetBookResponseDataCogsDetailSnapshotCoverageFromJSON, GetBookResponseDataCogsDetailSnapshotCoverageToJSON } from './GetBookResponseDataCogsDetailSnapshotCoverage.ts';
export interface GetBookResponseDataCogsDetail {
	beginningInventoryCents?: number | null;
	/** Line 36: items that entered inventory in the window at their cost, plus Inventory purchases expenses. */
	purchasesCents: number;
	endingInventoryCents?: number | null;
	derivedCogsCents?: number | null;
	soldCogsCents: number;
	/** Lost / written-off stock at its cost (the "Inventory written off" line 4 cost); 0 with none. */
	writeOffCents?: number | null;
	/** How many write-off adjustments make it up. */
	writeOffs?: number | null;
	soldWithoutCost: number;
	snapshotCoverage: GetBookResponseDataCogsDetailSnapshotCoverage;
}
export function GetBookResponseDataCogsDetailFromJSON(json: any): GetBookResponseDataCogsDetail {
	return GetBookResponseDataCogsDetailFromJSONTyped(json, false);
}
export function GetBookResponseDataCogsDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataCogsDetail {
	if (json == null) return json;
	return {
		'beginningInventoryCents': json['beginningInventoryCents'] ?? undefined,
		'purchasesCents': json['purchasesCents'],
		'endingInventoryCents': json['endingInventoryCents'] ?? undefined,
		'derivedCogsCents': json['derivedCogsCents'] ?? undefined,
		'soldCogsCents': json['soldCogsCents'],
		'writeOffCents': json['writeOffCents'] ?? undefined,
		'writeOffs': json['writeOffs'] ?? undefined,
		'soldWithoutCost': json['soldWithoutCost'],
		'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageFromJSON(json['snapshotCoverage']),
	};
}
export function GetBookResponseDataCogsDetailToJSON(value?: GetBookResponseDataCogsDetail | null): any {
	if (value == null) return value;
	return {
		'beginningInventoryCents': value.beginningInventoryCents,
		'purchasesCents': value.purchasesCents,
		'endingInventoryCents': value.endingInventoryCents,
		'derivedCogsCents': value.derivedCogsCents,
		'soldCogsCents': value.soldCogsCents,
		'writeOffCents': value.writeOffCents,
		'writeOffs': value.writeOffs,
		'soldWithoutCost': value.soldWithoutCost,
		'snapshotCoverage': GetBookResponseDataCogsDetailSnapshotCoverageToJSON(value.snapshotCoverage),
	};
}
