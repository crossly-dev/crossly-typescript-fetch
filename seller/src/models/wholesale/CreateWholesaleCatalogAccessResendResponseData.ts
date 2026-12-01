export interface CreateWholesaleCatalogAccessResendResponseData {
	grantId: string;
	resent: boolean;
	nextResendAt: string;
}
export function CreateWholesaleCatalogAccessResendResponseDataFromJSON(json: any): CreateWholesaleCatalogAccessResendResponseData {
	return CreateWholesaleCatalogAccessResendResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleCatalogAccessResendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogAccessResendResponseData {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
		'resent': json['resent'],
		'nextResendAt': json['nextResendAt'],
	};
}
export function CreateWholesaleCatalogAccessResendResponseDataToJSON(value?: CreateWholesaleCatalogAccessResendResponseData | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'resent': value.resent,
		'nextResendAt': value.nextResendAt,
	};
}
