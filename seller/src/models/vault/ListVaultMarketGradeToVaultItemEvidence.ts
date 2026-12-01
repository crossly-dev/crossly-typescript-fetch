export interface ListVaultMarketGradeToVaultItemEvidence {
	scans: number;
	grades: number;
	verifiedGrade: boolean;
}
export function ListVaultMarketGradeToVaultItemEvidenceFromJSON(json: any): ListVaultMarketGradeToVaultItemEvidence {
	return ListVaultMarketGradeToVaultItemEvidenceFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemEvidenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemEvidence {
	if (json == null) return json;
	return {
		'scans': json['scans'],
		'grades': json['grades'],
		'verifiedGrade': json['verifiedGrade'],
	};
}
export function ListVaultMarketGradeToVaultItemEvidenceToJSON(value?: ListVaultMarketGradeToVaultItemEvidence | null): any {
	if (value == null) return value;
	return {
		'scans': value.scans,
		'grades': value.grades,
		'verifiedGrade': value.verifiedGrade,
	};
}
