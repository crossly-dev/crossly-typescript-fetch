import { exists, mapValues } from '../../runtime.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface UpdateRentalOfferRequest {
  dailyCents: number;
  depositCents: number;
  minDays: number;
  maxDays: number;
  bufferDays: number;
  weeklyCents?: number | null;
  rentOnly?: boolean;
  requireApproval?: boolean;
  active?: boolean;
  blackoutRanges?: Array<StartEnd>;
  returnPolicy?: string | null;
  /**
   * 1129: the item's own rental options (@crosslister/shared/rentals RentalOptionsPatch); validated by the service.
   */
  options?: { [key: string]: any; };
  quantity?: number;
}

export function UpdateRentalOfferRequestFromJSON(json: any): UpdateRentalOfferRequest {
  return UpdateRentalOfferRequestFromJSONTyped(json, false);
}

export function UpdateRentalOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dailyCents': json['dailyCents'],
    'depositCents': json['depositCents'],
    'minDays': json['minDays'],
    'maxDays': json['maxDays'],
    'bufferDays': json['bufferDays'],
    'weeklyCents': !exists(json, 'weeklyCents') ? undefined : json['weeklyCents'],
    'rentOnly': !exists(json, 'rentOnly') ? undefined : json['rentOnly'],
    'requireApproval': !exists(json, 'requireApproval') ? undefined : json['requireApproval'],
    'active': !exists(json, 'active') ? undefined : json['active'],
    'blackoutRanges': !exists(json, 'blackoutRanges') ? undefined : ((json['blackoutRanges'] as Array<any>).map(StartEndFromJSON)),
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
    'options': !exists(json, 'options') ? undefined : json['options'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
  };
}

export function UpdateRentalOfferRequestToJSON(value?: UpdateRentalOfferRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dailyCents': value.dailyCents,
    'depositCents': value.depositCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'bufferDays': value.bufferDays,
    'weeklyCents': value.weeklyCents,
    'rentOnly': value.rentOnly,
    'requireApproval': value.requireApproval,
    'active': value.active,
    'blackoutRanges': value.blackoutRanges === undefined ? undefined : ((value.blackoutRanges as Array<any>).map(StartEndToJSON)),
    'returnPolicy': value.returnPolicy,
    'options': value.options,
    'quantity': value.quantity,
  };
}

