export interface CreateBuyerRentalIdentityStartResponseData {
	alreadyVerified?: boolean;
	clientSecret?: string | null;
	url?: string | null;
	verificationId?: string;
}
export function CreateBuyerRentalIdentityStartResponseDataFromJSON(json: any): CreateBuyerRentalIdentityStartResponseData {
	return CreateBuyerRentalIdentityStartResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerRentalIdentityStartResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalIdentityStartResponseData {
	if (json == null) return json;
	return {
		'alreadyVerified': json['alreadyVerified'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'url': json['url'] ?? undefined,
		'verificationId': json['verificationId'] ?? undefined,
	};
}
export function CreateBuyerRentalIdentityStartResponseDataToJSON(value?: CreateBuyerRentalIdentityStartResponseData | null): any {
	if (value == null) return value;
	return {
		'alreadyVerified': value.alreadyVerified,
		'clientSecret': value.clientSecret,
		'url': value.url,
		'verificationId': value.verificationId,
	};
}
