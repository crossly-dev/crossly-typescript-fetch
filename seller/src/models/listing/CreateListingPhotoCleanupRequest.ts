import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPhotoCleanupRequest {
  listingIds?: Array<string>;
  bulkBatchId?: string;
  batchItemIds?: Array<string>;
  /**
   * remove_bg, white_bg, color_bg:#rrggbb, auto_crop, square_pad, shadow (one background at most).
   */
  ops: Array<string>;
  photoScope?: CreateListingPhotoCleanupRequestPhotoScopeEnum;
  pushToMarketplaces?: boolean;
}

export enum CreateListingPhotoCleanupRequestPhotoScopeEnum {
  Cover = 'cover',
  All = 'all'
}

export function CreateListingPhotoCleanupRequestFromJSON(json: any): CreateListingPhotoCleanupRequest {
  return CreateListingPhotoCleanupRequestFromJSONTyped(json, false);
}

export function CreateListingPhotoCleanupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPhotoCleanupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'bulkBatchId': !exists(json, 'bulkBatchId') ? undefined : json['bulkBatchId'],
    'batchItemIds': !exists(json, 'batchItemIds') ? undefined : json['batchItemIds'],
    'ops': json['ops'],
    'photoScope': !exists(json, 'photoScope') ? undefined : json['photoScope'],
    'pushToMarketplaces': !exists(json, 'pushToMarketplaces') ? undefined : json['pushToMarketplaces'],
  };
}

export function CreateListingPhotoCleanupRequestToJSON(value?: CreateListingPhotoCleanupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'bulkBatchId': value.bulkBatchId,
    'batchItemIds': value.batchItemIds,
    'ops': value.ops,
    'photoScope': value.photoScope,
    'pushToMarketplaces': value.pushToMarketplaces,
  };
}

