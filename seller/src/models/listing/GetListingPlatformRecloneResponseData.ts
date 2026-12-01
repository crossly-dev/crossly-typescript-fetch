import { exists, mapValues } from '../../runtime.ts';
export interface GetListingPlatformRecloneResponseData {
  id: string;
  listingId: string;
  platform: string;
  oldExternalId: string;
  newExternalId?: string | null;
  state: GetListingPlatformRecloneResponseDataStateEnum;
  endMethod: GetListingPlatformRecloneResponseDataEndMethodEnum;
  /**
   * Seller-facing line for awaiting_seller / failed.
   */
  message?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum GetListingPlatformRecloneResponseDataStateEnum {
  Completed = 'completed',
  Cancelled = 'cancelled',
  Failed = 'failed',
  Ending = 'ending',
  AwaitingSeller = 'awaiting_seller',
  ConfirmingEnd = 'confirming_end',
  Publishing = 'publishing'
}/**
*/
export enum GetListingPlatformRecloneResponseDataEndMethodEnum {
  Seller = 'seller',
  Direct = 'direct',
  Relay = 'relay'
}

export function GetListingPlatformRecloneResponseDataFromJSON(json: any): GetListingPlatformRecloneResponseData {
  return GetListingPlatformRecloneResponseDataFromJSONTyped(json, false);
}

export function GetListingPlatformRecloneResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingPlatformRecloneResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'platform': json['platform'],
    'oldExternalId': json['oldExternalId'],
    'newExternalId': !exists(json, 'newExternalId') ? undefined : json['newExternalId'],
    'state': json['state'],
    'endMethod': json['endMethod'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetListingPlatformRecloneResponseDataToJSON(value?: GetListingPlatformRecloneResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'platform': value.platform,
    'oldExternalId': value.oldExternalId,
    'newExternalId': value.newExternalId,
    'state': value.state,
    'endMethod': value.endMethod,
    'message': value.message,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

