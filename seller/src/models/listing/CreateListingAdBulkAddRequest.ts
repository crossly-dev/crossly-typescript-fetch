import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingAdBulkAddRequest {
  platform: string;
  /**
   * Crossly: the campaign uuid; a marketplace: its own campaign id.
   */
  campaignId: string;
  /**
   * Master listing ids: each one's live row on `platform` is added.
   */
  listingIds: Array<string>;
  ratePct?: number;
  bidCents?: number;
}

export function CreateListingAdBulkAddRequestFromJSON(json: any): CreateListingAdBulkAddRequest {
  return CreateListingAdBulkAddRequestFromJSONTyped(json, false);
}

export function CreateListingAdBulkAddRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdBulkAddRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'campaignId': json['campaignId'],
    'listingIds': json['listingIds'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
  };
}

export function CreateListingAdBulkAddRequestToJSON(value?: CreateListingAdBulkAddRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'campaignId': value.campaignId,
    'listingIds': value.listingIds,
    'ratePct': value.ratePct,
    'bidCents': value.bidCents,
  };
}

