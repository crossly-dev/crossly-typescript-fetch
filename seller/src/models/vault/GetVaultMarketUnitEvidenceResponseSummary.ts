export interface GetVaultMarketUnitEvidenceResponseSummary {
	scans: number;
	grades: number;
	verifiedGrade: boolean;
	atIntake: boolean;
}
export function GetVaultMarketUnitEvidenceResponseSummaryFromJSON(json: any): GetVaultMarketUnitEvidenceResponseSummary {
	return GetVaultMarketUnitEvidenceResponseSummaryFromJSONTyped(json, false);
}
export function GetVaultMarketUnitEvidenceResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponseSummary {
	if (json == null) return json;
	return {
		'scans': json['scans'],
		'grades': json['grades'],
		'verifiedGrade': json['verifiedGrade'],
		'atIntake': json['atIntake'],
	};
}
export function GetVaultMarketUnitEvidenceResponseSummaryToJSON(value?: GetVaultMarketUnitEvidenceResponseSummary | null): any {
	if (value == null) return value;
	return {
		'scans': value.scans,
		'grades': value.grades,
		'verifiedGrade': value.verifiedGrade,
		'atIntake': value.atIntake,
	};
}
