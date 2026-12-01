export interface GetBuyerPassportResponseDataAuthenticated {
	certificateUrl?: string | null;
	at?: string | null;
}
export function GetBuyerPassportResponseDataAuthenticatedFromJSON(json: any): GetBuyerPassportResponseDataAuthenticated {
	return GetBuyerPassportResponseDataAuthenticatedFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataAuthenticatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataAuthenticated {
	if (json == null) return json;
	return {
		'certificateUrl': json['certificateUrl'] ?? undefined,
		'at': json['at'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataAuthenticatedToJSON(value?: GetBuyerPassportResponseDataAuthenticated | null): any {
	if (value == null) return value;
	return {
		'certificateUrl': value.certificateUrl,
		'at': value.at,
	};
}
