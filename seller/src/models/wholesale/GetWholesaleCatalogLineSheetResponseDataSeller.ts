export interface GetWholesaleCatalogLineSheetResponseDataSeller {
	companyName?: string | null;
	contactEmail?: string | null;
	shipsFromRegion?: string | null;
	leadTimeDays?: number | null;
	paymentTermsOffered: Array<string>;
	returnPolicy?: string | null;
	returnPresetId?: string | null;
}
export function GetWholesaleCatalogLineSheetResponseDataSellerFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataSeller {
	return GetWholesaleCatalogLineSheetResponseDataSellerFromJSONTyped(json, false);
}
export function GetWholesaleCatalogLineSheetResponseDataSellerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataSeller {
	if (json == null) return json;
	return {
		'companyName': json['companyName'] ?? undefined,
		'contactEmail': json['contactEmail'] ?? undefined,
		'shipsFromRegion': json['shipsFromRegion'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'paymentTermsOffered': json['paymentTermsOffered'],
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'returnPresetId': json['returnPresetId'] ?? undefined,
	};
}
export function GetWholesaleCatalogLineSheetResponseDataSellerToJSON(value?: GetWholesaleCatalogLineSheetResponseDataSeller | null): any {
	if (value == null) return value;
	return {
		'companyName': value.companyName,
		'contactEmail': value.contactEmail,
		'shipsFromRegion': value.shipsFromRegion,
		'leadTimeDays': value.leadTimeDays,
		'paymentTermsOffered': value.paymentTermsOffered,
		'returnPolicy': value.returnPolicy,
		'returnPresetId': value.returnPresetId,
	};
}
