export interface DeleteWholesaleCatalogAccessResponseData {
	grantId: string;
	revoked: boolean;
}
export function DeleteWholesaleCatalogAccessResponseDataFromJSON(json: any): DeleteWholesaleCatalogAccessResponseData {
	return DeleteWholesaleCatalogAccessResponseDataFromJSONTyped(json, false);
}
export function DeleteWholesaleCatalogAccessResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWholesaleCatalogAccessResponseData {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
		'revoked': json['revoked'],
	};
}
export function DeleteWholesaleCatalogAccessResponseDataToJSON(value?: DeleteWholesaleCatalogAccessResponseData | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'revoked': value.revoked,
	};
}
