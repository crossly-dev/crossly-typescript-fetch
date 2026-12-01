import { exists, mapValues } from '../../runtime.ts';
/**
 * Turn best offers on or off on every offer-taking marketplace the listing is on.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers {
  set: boolean;
}

export function CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers {
  return CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffersToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesAcceptOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
  };
}

