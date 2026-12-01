import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalPolicyResponseDataReturnArrivalPhotos,
  GetRentalPolicyResponseDataReturnArrivalPhotosFromJSON,
  GetRentalPolicyResponseDataReturnArrivalPhotosFromJSONTyped,
  GetRentalPolicyResponseDataReturnArrivalPhotosToJSON,
} from './GetRentalPolicyResponseDataReturnArrivalPhotos.ts';

export interface GetRentalPolicyResponseDataReturn {
  /**
   * The preset id, or null when nothing is set (the built-in default).
   */
  presetId?: string | null;
  presetName?: string | null;
  /**
   * Where in the cascade it came from (listing, store, seller default, …).
   */
  level: GetRentalPolicyResponseDataReturnLevelEnum;
  /**
   * One line a renter reads ("30 days · seller pays").
   */
  summary?: string | null;
  /**
   * The seller's editor for this policy (Settings › Policies), or the list to create one when none is set.
   */
  editPath: string;
  protections: Array<string>;
  arrivalPhotos: GetRentalPolicyResponseDataReturnArrivalPhotos;
  /**
   * Days after the return the seller may claim on the deposit; null = the rentals default.
   */
  claimWindowDays?: number | null;
}

export enum GetRentalPolicyResponseDataReturnLevelEnum {
  Default = 'default',
  Override = 'override',
  Legacy = 'legacy',
  Listing = 'listing',
  Store = 'store',
  SellerDefault = 'seller_default'
}

export function GetRentalPolicyResponseDataReturnFromJSON(json: any): GetRentalPolicyResponseDataReturn {
  return GetRentalPolicyResponseDataReturnFromJSONTyped(json, false);
}

export function GetRentalPolicyResponseDataReturnFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseDataReturn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'presetName': !exists(json, 'presetName') ? undefined : json['presetName'],
    'level': json['level'],
    'summary': !exists(json, 'summary') ? undefined : json['summary'],
    'editPath': json['editPath'],
    'protections': json['protections'],
    'arrivalPhotos': GetRentalPolicyResponseDataReturnArrivalPhotosFromJSON(json['arrivalPhotos']),
    'claimWindowDays': !exists(json, 'claimWindowDays') ? undefined : json['claimWindowDays'],
  };
}

export function GetRentalPolicyResponseDataReturnToJSON(value?: GetRentalPolicyResponseDataReturn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presetId': value.presetId,
    'presetName': value.presetName,
    'level': value.level,
    'summary': value.summary,
    'editPath': value.editPath,
    'protections': value.protections,
    'arrivalPhotos': GetRentalPolicyResponseDataReturnArrivalPhotosToJSON(value.arrivalPhotos),
    'claimWindowDays': value.claimWindowDays,
  };
}

