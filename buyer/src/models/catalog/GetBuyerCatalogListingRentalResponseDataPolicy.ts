import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos,
  GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSON,
  GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosToJSON,
} from './GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotos.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'returnPolicyName': !exists(json, 'returnPolicyName') ? undefined : json['returnPolicyName'],
    'protections': json['protections'],
    'arrivalPhotos': GetBuyerCatalogListingRentalResponseDataPolicyArrivalPhotosFromJSON(json['arrivalPhotos']),
    'claimWindowDays': !exists(json, 'claimWindowDays') ? undefined : json['claimWindowDays'],
    'payment': !exists(json, 'payment') ? undefined : json['payment'],
    'acceptedMethods': json['acceptedMethods'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataPolicyToJSON(value?: GetBuyerCatalogListingRentalResponseDataPolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

