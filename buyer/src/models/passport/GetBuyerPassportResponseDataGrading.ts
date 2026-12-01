export interface GetBuyerPassportResponseDataGrading {
	grader: string;
	grade: string;
	certNumber?: string | null;
}
export function GetBuyerPassportResponseDataGradingFromJSON(json: any): GetBuyerPassportResponseDataGrading {
	return GetBuyerPassportResponseDataGradingFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataGradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataGrading {
	if (json == null) return json;
	return {
		'grader': json['grader'],
		'grade': json['grade'],
		'certNumber': json['certNumber'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataGradingToJSON(value?: GetBuyerPassportResponseDataGrading | null): any {
	if (value == null) return value;
	return {
		'grader': value.grader,
		'grade': value.grade,
		'certNumber': value.certNumber,
	};
}
