import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPlatformRecloneResponse {
  id: string;
  listingId: string;
  platform: string;
  oldExternalId: string;
  newExternalId?: string | null;
  state: CreateListingPlatformRecloneResponseStateEnum;
  endMethod: CreateListingPlatformRecloneResponseEndMethodEnum;
  /**
   * Seller-facing line for awaiting_seller / failed.
   */
  message?: string | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateListingPlatformRecloneResponseStateEnum {
  Completed = 'completed',
  Cancelled = 'cancelled',
  Failed = 'failed',
  Ending = 'ending',
  AwaitingSeller = 'awaiting_seller',
  ConfirmingEnd = 'confirming_end',
  Publishing = 'publishing'
}/**
*/
export enum CreateListingPlatformRecloneResponseEndMethodEnum {
  Seller = 'seller',
  Direct = 'direct',
  Relay = 'relay'
}

export function CreateListingPlatformRecloneResponseFromJSON(json: any): CreateListingPlatformRecloneResponse {
  return CreateListingPlatformRecloneResponseFromJSONTyped(json, false);
}

export function CreateListingPlatformRecloneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformRecloneResponse {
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

export function CreateListingPlatformRecloneResponseToJSON(value?: CreateListingPlatformRecloneResponse | null): any {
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

