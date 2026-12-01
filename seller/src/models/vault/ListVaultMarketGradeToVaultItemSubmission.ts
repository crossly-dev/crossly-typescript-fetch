export interface ListVaultMarketGradeToVaultItemSubmission {
	status: string;
	graderSlug: string;
	graderName: string;
	tierSlug?: string | null;
	inboundLabelUrl?: string | null;
	inboundTracking?: string | null;
	chargedCents: number;
	runCutoffAt?: string | null;
}
export function ListVaultMarketGradeToVaultItemSubmissionFromJSON(json: any): ListVaultMarketGradeToVaultItemSubmission {
	return ListVaultMarketGradeToVaultItemSubmissionFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemSubmissionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemSubmission {
	if (json == null) return json;
	return {
		'status': json['status'],
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'inboundLabelUrl': json['inboundLabelUrl'] ?? undefined,
		'inboundTracking': json['inboundTracking'] ?? undefined,
		'chargedCents': json['chargedCents'],
		'runCutoffAt': json['runCutoffAt'] ?? undefined,
	};
}
export function ListVaultMarketGradeToVaultItemSubmissionToJSON(value?: ListVaultMarketGradeToVaultItemSubmission | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'tierSlug': value.tierSlug,
		'inboundLabelUrl': value.inboundLabelUrl,
		'inboundTracking': value.inboundTracking,
		'chargedCents': value.chargedCents,
		'runCutoffAt': value.runCutoffAt,
	};
}
