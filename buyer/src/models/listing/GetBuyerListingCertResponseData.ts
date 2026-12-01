export interface GetBuyerListingCertResponseData {
	graderSlug: string;
	graderName: string;
	grade: string;
	qualifier?: string | null;
	certNumber?: string | null;
	/** The grader's own cert page — always offered, verified or not. */
	lookupUrl?: string | null;
	status: GetBuyerListingCertResponseDataStatusEnum;
	/** The grader's label for the cert, e.g. 'GEM MT 10'. */
	label?: string | null;
	population?: number | null;
	popHigher?: number | null;
	checkedAt?: string | null;
}
export enum GetBuyerListingCertResponseDataStatusEnum {
	Verified = 'verified',
	Mismatch = 'mismatch',
	NotFound = 'not_found',
	Unchecked = 'unchecked'
}
export function GetBuyerListingCertResponseDataFromJSON(json: any): GetBuyerListingCertResponseData {
	return GetBuyerListingCertResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingCertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingCertResponseData {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'graderName': json['graderName'],
		'grade': json['grade'],
		'qualifier': json['qualifier'] ?? undefined,
		'certNumber': json['certNumber'] ?? undefined,
		'lookupUrl': json['lookupUrl'] ?? undefined,
		'status': json['status'],
		'label': json['label'] ?? undefined,
		'population': json['population'] ?? undefined,
		'popHigher': json['popHigher'] ?? undefined,
		'checkedAt': json['checkedAt'] ?? undefined,
	};
}
export function GetBuyerListingCertResponseDataToJSON(value?: GetBuyerListingCertResponseData | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'graderName': value.graderName,
		'grade': value.grade,
		'qualifier': value.qualifier,
		'certNumber': value.certNumber,
		'lookupUrl': value.lookupUrl,
		'status': value.status,
		'label': value.label,
		'population': value.population,
		'popHigher': value.popHigher,
		'checkedAt': value.checkedAt,
	};
}
