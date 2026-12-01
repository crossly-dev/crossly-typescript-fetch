export interface GetBuyerWholesaleCatalogApplyResponseDataPrefill {
	businessName?: string | null;
	businessType?: string | null;
	taxId?: string | null;
	resaleCertUrl?: string | null;
	taxExemptStatus?: string | null;
	businessVerified: boolean;
}
export function GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseDataPrefill {
	return GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseDataPrefill {
	if (json == null) return json;
	return {
		'businessName': json['businessName'] ?? undefined,
		'businessType': json['businessType'] ?? undefined,
		'taxId': json['taxId'] ?? undefined,
		'resaleCertUrl': json['resaleCertUrl'] ?? undefined,
		'taxExemptStatus': json['taxExemptStatus'] ?? undefined,
		'businessVerified': json['businessVerified'],
	};
}
export function GetBuyerWholesaleCatalogApplyResponseDataPrefillToJSON(value?: GetBuyerWholesaleCatalogApplyResponseDataPrefill | null): any {
	if (value == null) return value;
	return {
		'businessName': value.businessName,
		'businessType': value.businessType,
		'taxId': value.taxId,
		'resaleCertUrl': value.resaleCertUrl,
		'taxExemptStatus': value.taxExemptStatus,
		'businessVerified': value.businessVerified,
	};
}
