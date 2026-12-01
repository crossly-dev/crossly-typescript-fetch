export interface ListPassportsItemGrading {
	graderSlug: string;
	grade: string;
	certNumber?: string | null;
	verifiedAt?: string | null;
}
export function ListPassportsItemGradingFromJSON(json: any): ListPassportsItemGrading {
	return ListPassportsItemGradingFromJSONTyped(json, false);
}
export function ListPassportsItemGradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportsItemGrading {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'grade': json['grade'],
		'certNumber': json['certNumber'] ?? undefined,
		'verifiedAt': json['verifiedAt'] ?? undefined,
	};
}
export function ListPassportsItemGradingToJSON(value?: ListPassportsItemGrading | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'grade': value.grade,
		'certNumber': value.certNumber,
		'verifiedAt': value.verifiedAt,
	};
}
