export interface GetVaultMarketUnitEvidenceResponseGrades {
	id: string;
	submissionId: string;
	source: GetVaultMarketUnitEvidenceResponseGradesSourceEnum;
	atIntake: boolean;
	/** Graded in a Crossly Grading Run at the hub (not the seller's own Direct account). */
	byCrossly: boolean;
	graderSlug: string;
	graderName: string;
	tierSlug?: string | null;
	grade?: string | null;
	qualifier?: string | null;
	sealGrade?: string | null;
	certNumber?: string | null;
	gradeKey?: string | null;
	/** The grader's own cert record agrees with the grade. */
	certVerified: boolean;
	verifiedAt?: string | null;
	prescreen: boolean;
	prescreenNote?: string | null;
	intakePhotos: Array<string>;
	status: string;
	gradedAt?: string | null;
}
export enum GetVaultMarketUnitEvidenceResponseGradesSourceEnum {
	Owner = 'owner',
	Deposit = 'deposit',
	Ops = 'ops',
	GradeToVault = 'grade_to_vault',
	VaultGrading = 'vault_grading',
	GradingReturn = 'grading_return'
}
export function GetVaultMarketUnitEvidenceResponseGradesFromJSON(json: any): GetVaultMarketUnitEvidenceResponseGrades {
	return GetVaultMarketUnitEvidenceResponseGradesFromJSONTyped(json, false);
}
export function GetVaultMarketUnitEvidenceResponseGradesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponseGrades {
	if (json == null) return json;
	return {
		'id': json['id'],
		'submissionId': json['submissionId'],
		'source': json['source'],
		'atIntake': json['atIntake'],
		'byCrossly': json['byCrossly'],
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'qualifier': json['qualifier'] ?? undefined,
		'sealGrade': json['sealGrade'] ?? undefined,
		'certNumber': json['certNumber'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
		'certVerified': json['certVerified'],
		'verifiedAt': json['verifiedAt'] ?? undefined,
		'prescreen': json['prescreen'],
		'prescreenNote': json['prescreenNote'] ?? undefined,
		'intakePhotos': json['intakePhotos'],
		'status': json['status'],
		'gradedAt': json['gradedAt'] ?? undefined,
	};
}
export function GetVaultMarketUnitEvidenceResponseGradesToJSON(value?: GetVaultMarketUnitEvidenceResponseGrades | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'submissionId': value.submissionId,
		'source': value.source,
		'atIntake': value.atIntake,
		'byCrossly': value.byCrossly,
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'tierSlug': value.tierSlug,
		'grade': value.grade,
		'qualifier': value.qualifier,
		'sealGrade': value.sealGrade,
		'certNumber': value.certNumber,
		'gradeKey': value.gradeKey,
		'certVerified': value.certVerified,
		'verifiedAt': value.verifiedAt,
		'prescreen': value.prescreen,
		'prescreenNote': value.prescreenNote,
		'intakePhotos': value.intakePhotos,
		'status': value.status,
		'gradedAt': value.gradedAt,
	};
}
