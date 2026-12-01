import { GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos, GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSON, GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosToJSON } from './GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos.ts';
export interface GetBuyerCatalogListingRentalResponseDataPolicy {
	returnPolicy?: string | null;
	returnPolicyName?: string | null;
	protections: Array<string>;
	arrivalPhotos: GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos;
	claimWindowDays?: number | null;
	payment?: string | null;
	acceptedMethods: Array<string>;
}
export function GetBuyerCatalogListingRentalResponseDataPolicyFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataPolicy {
	return GetBuyerCatalogListingRentalResponseDataPolicyFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataPolicy {
	if (json == null) return json;
	return {
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'returnPolicyName': json['returnPolicyName'] ?? undefined,
		'protections': json['protections'],
		'arrivalPhotos': GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSON(json['arrivalPhotos']),
		'claimWindowDays': json['claimWindowDays'] ?? undefined,
		'payment': json['payment'] ?? undefined,
		'acceptedMethods': json['acceptedMethods'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataPolicyToJSON(value?: GetBuyerCatalogListingRentalResponseDataPolicy | null): any {
	if (value == null) return value;
	return {
		'returnPolicy': value.returnPolicy,
		'returnPolicyName': value.returnPolicyName,
		'protections': value.protections,
		'arrivalPhotos': GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosToJSON(value.arrivalPhotos),
		'claimWindowDays': value.claimWindowDays,
		'payment': value.payment,
		'acceptedMethods': value.acceptedMethods,
	};
}
