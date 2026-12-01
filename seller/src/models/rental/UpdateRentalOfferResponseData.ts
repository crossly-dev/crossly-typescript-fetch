import { exists, mapValues } from '../../runtime.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface UpdateRentalOfferResponseData {
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  storefrontId?: string | null;
  quantity: number;
  platformListingId: string;
  options: { [key: string]: any; };
  sellerUserId: string;
  depositCents: number;
  minDays: number;
  maxDays: number;
  dailyCents: number;
  weeklyCents?: number | null;
  bufferDays: number;
  rentOnly: boolean;
  requireApproval: boolean;
  blackoutRanges: Array<StartEnd>;
  returnPolicy?: string | null;
}

export function UpdateRentalOfferResponseDataFromJSON(json: any): UpdateRentalOfferResponseData {
  return UpdateRentalOfferResponseDataFromJSONTyped(json, false);
}

export function UpdateRentalOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalOfferResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'active': json['active'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'quantity': json['quantity'],
    'platformListingId': json['platformListingId'],
    'options': json['options'],
    'sellerUserId': json['sellerUserId'],
    'depositCents': json['depositCents'],
    'minDays': json['minDays'],
    'maxDays': json['maxDays'],
    'dailyCents': json['dailyCents'],
    'weeklyCents': !exists(json, 'weeklyCents') ? undefined : json['weeklyCents'],
    'bufferDays': json['bufferDays'],
    'rentOnly': json['rentOnly'],
    'requireApproval': json['requireApproval'],
    'blackoutRanges': ((json['blackoutRanges'] as Array<any>).map(StartEndFromJSON)),
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
  };
}

export function UpdateRentalOfferResponseDataToJSON(value?: UpdateRentalOfferResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'active': value.active,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'storefrontId': value.storefrontId,
    'quantity': value.quantity,
    'platformListingId': value.platformListingId,
    'options': value.options,
    'sellerUserId': value.sellerUserId,
    'depositCents': value.depositCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'dailyCents': value.dailyCents,
    'weeklyCents': value.weeklyCents,
    'bufferDays': value.bufferDays,
    'rentOnly': value.rentOnly,
    'requireApproval': value.requireApproval,
    'blackoutRanges': ((value.blackoutRanges as Array<any>).map(StartEndToJSON)),
    'returnPolicy': value.returnPolicy,
  };
}

