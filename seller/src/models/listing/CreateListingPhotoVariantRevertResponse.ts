import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPhotoVariantRevertResponse {
  id: string;
  listingId?: string | null;
  /**
   * Set for a bulk-list batch item instead of a listing.
   */
  batchItemId?: string | null;
  position: number;
  /**
   * The photo this one replaced. Revert puts it back.
   */
  sourceUrl: string;
  /**
   * The first photo of the chain (the seller's own upload), when edits were stacked.
   */
  originalUrl: string;
  url: string;
  ops: Array<string>;
  status: CreateListingPhotoVariantRevertResponseStatusEnum;
  createdAt: string;
}

export enum CreateListingPhotoVariantRevertResponseStatusEnum {
  Applied = 'applied',
  Reverted = 'reverted'
}

export function CreateListingPhotoVariantRevertResponseFromJSON(json: any): CreateListingPhotoVariantRevertResponse {
  return CreateListingPhotoVariantRevertResponseFromJSONTyped(json, false);
}

export function CreateListingPhotoVariantRevertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPhotoVariantRevertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'batchItemId': !exists(json, 'batchItemId') ? undefined : json['batchItemId'],
    'position': json['position'],
    'sourceUrl': json['sourceUrl'],
    'originalUrl': json['originalUrl'],
    'url': json['url'],
    'ops': json['ops'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function CreateListingPhotoVariantRevertResponseToJSON(value?: CreateListingPhotoVariantRevertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'batchItemId': value.batchItemId,
    'position': value.position,
    'sourceUrl': value.sourceUrl,
    'originalUrl': value.originalUrl,
    'url': value.url,
    'ops': value.ops,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

