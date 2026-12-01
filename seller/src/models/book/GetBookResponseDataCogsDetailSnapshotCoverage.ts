export interface GetBookResponseDataCogsDetailSnapshotCoverage {
	beginning?: string | null;
	ending?: string | null;
}
export function GetBookResponseDataCogsDetailSnapshotCoverageFromJSON(json: any): GetBookResponseDataCogsDetailSnapshotCoverage {
	return GetBookResponseDataCogsDetailSnapshotCoverageFromJSONTyped(json, false);
}
export function GetBookResponseDataCogsDetailSnapshotCoverageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataCogsDetailSnapshotCoverage {
	if (json == null) return json;
	return {
		'beginning': json['beginning'] ?? undefined,
		'ending': json['ending'] ?? undefined,
	};
}
export function GetBookResponseDataCogsDetailSnapshotCoverageToJSON(value?: GetBookResponseDataCogsDetailSnapshotCoverage | null): any {
	if (value == null) return value;
	return {
		'beginning': value.beginning,
		'ending': value.ending,
	};
}
