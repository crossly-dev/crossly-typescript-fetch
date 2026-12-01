import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingRentalResponseDataBooked,
  GetBuyerCatalogListingRentalResponseDataBookedFromJSON,
  GetBuyerCatalogListingRentalResponseDataBookedFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataBookedToJSON,
} from './GetBuyerCatalogListingRentalResponseDataBooked.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptions,
  GetBuyerCatalogListingRentalResponseDataOptionsFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptions.ts';
import {
  GetBuyerCatalogListingRentalResponseDataPolicy,
  GetBuyerCatalogListingRentalResponseDataPolicyFromJSON,
  GetBuyerCatalogListingRentalResponseDataPolicyFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataPolicyToJSON,
} from './GetBuyerCatalogListingRentalResponseDataPolicy.ts';

export interface GetBuyerCatalogListingRentalResponseData {
  dailyCents: number;
  weeklyCents?: number | null;
  depositCents?: number | null;
  minDays: number;
  maxDays: number;
  bufferDays: number;
  rentOnly: boolean;
  requireApproval: boolean;
  available: boolean;
  returnPolicy?: string | null;
  policy?: GetBuyerCatalogListingRentalResponseDataPolicy | null;
  booked: Array<GetBuyerCatalogListingRentalResponseDataBooked>;
  options: GetBuyerCatalogListingRentalResponseDataOptions;
  unitsFree: { [key: string]: any; };
}

export function GetBuyerCatalogListingRentalResponseDataFromJSON(json: any): GetBuyerCatalogListingRentalResponseData {
  return GetBuyerCatalogListingRentalResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyCents': json['dailyCents'],
    'weeklyCents': !exists(json, 'weeklyCents') ? undefined : json['weeklyCents'],
    'depositCents': !exists(json, 'depositCents') ? undefined : json['depositCents'],
    'minDays': json['minDays'],
    'maxDays': json['maxDays'],
    'bufferDays': json['bufferDays'],
    'rentOnly': json['rentOnly'],
    'requireApproval': json['requireApproval'],
    'available': json['available'],
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'policy': !exists(json, 'policy') ? undefined : GetBuyerCatalogListingRentalResponseDataPolicyFromJSON(json['policy']),
    'booked': ((json['booked'] as Array<any>).map(GetBuyerCatalogListingRentalResponseDataBookedFromJSON)),
    'options': GetBuyerCatalogListingRentalResponseDataOptionsFromJSON(json['options']),
    'unitsFree': json['unitsFree'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataToJSON(value?: GetBuyerCatalogListingRentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyCents': value.dailyCents,
    'weeklyCents': value.weeklyCents,
    'depositCents': value.depositCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'bufferDays': value.bufferDays,
    'rentOnly': value.rentOnly,
    'requireApproval': value.requireApproval,
    'available': value.available,
    'returnPolicy': value.returnPolicy,
    'policy': GetBuyerCatalogListingRentalResponseDataPolicyToJSON(value.policy),
    'booked': ((value.booked as Array<any>).map(GetBuyerCatalogListingRentalResponseDataBookedToJSON)),
    'options': GetBuyerCatalogListingRentalResponseDataOptionsToJSON(value.options),
    'unitsFree': value.unitsFree,
  };
}

