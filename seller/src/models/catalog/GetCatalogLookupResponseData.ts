import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMagicScanResponsePhotoIdentifierIdentifier,
  CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON,
  CreateMagicScanResponsePhotoIdentifierIdentifierFromJSONTyped,
  CreateMagicScanResponsePhotoIdentifierIdentifierToJSON,
} from '../magic/CreateMagicScanResponsePhotoIdentifierIdentifier.ts';
import {
  GetCatalogLookupResponseDataOffers,
  GetCatalogLookupResponseDataOffersFromJSON,
  GetCatalogLookupResponseDataOffersFromJSONTyped,
  GetCatalogLookupResponseDataOffersToJSON,
} from './GetCatalogLookupResponseDataOffers.ts';

export interface GetCatalogLookupResponseData {
  identifier: CreateMagicScanResponsePhotoIdentifierIdentifier;
  offers: Array<GetCatalogLookupResponseDataOffers>;
}

export function GetCatalogLookupResponseDataFromJSON(json: any): GetCatalogLookupResponseData {
  return GetCatalogLookupResponseDataFromJSONTyped(json, false);
}

export function GetCatalogLookupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierFromJSON(json['identifier']),
    'offers': ((json['offers'] as Array<any>).map(GetCatalogLookupResponseDataOffersFromJSON)),
  };
}

export function GetCatalogLookupResponseDataToJSON(value?: GetCatalogLookupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identifier': CreateMagicScanResponsePhotoIdentifierIdentifierToJSON(value.identifier),
    'offers': ((value.offers as Array<any>).map(GetCatalogLookupResponseDataOffersToJSON)),
  };
}

