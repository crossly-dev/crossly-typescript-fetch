import { CreateMagicScanResponsePhotoIdentifierIdentifier, CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON, CreateMagicScanResponsePhotoIdentifierIdentifierToJSON } from '../magic/CreateMagicScanResponsePhotoIdentifierIdentifier.ts';
import { GetCatalogLookupResponseDataOffers, GetCatalogLookupResponseDataOffersFromJSON, GetCatalogLookupResponseDataOffersToJSON } from './GetCatalogLookupResponseDataOffers.ts';
export interface GetCatalogLookupResponseData {
	identifier: CreateMagicScanResponsePhotoIdentifierIdentifier;
	offers: Array<GetCatalogLookupResponseDataOffers>;
}
export function GetCatalogLookupResponseDataFromJSON(json: any): GetCatalogLookupResponseData {
	return GetCatalogLookupResponseDataFromJSONTyped(json, false);
}
export function GetCatalogLookupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseData {
	if (json == null) return json;
	return {
		'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON(json['identifier']),
		'offers': ((json['offers'] as Array<any>).map(GetCatalogLookupResponseDataOffersFromJSON)),
	};
}
export function GetCatalogLookupResponseDataToJSON(value?: GetCatalogLookupResponseData | null): any {
	if (value == null) return value;
	return {
		'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierToJSON(value.identifier),
		'offers': ((value.offers as Array<any>).map(GetCatalogLookupResponseDataOffersToJSON)),
	};
}
