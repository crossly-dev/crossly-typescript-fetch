import { exists, mapValues } from '../../runtime.ts';
/**
 * A listing to preview prices with: the first of the selection.
 */
export interface CreateListingBulkCrosspostPreflightResponseSample {
  listingId: string;
  title?: string | null;
  price?: string | null;
  currency?: string | null;
}

export function CreateListingBulkCrosspostPreflightResponseSampleFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseSample {
  return CreateListingBulkCrosspostPreflightResponseSampleFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightResponseSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseSample {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function CreateListingBulkCrosspostPreflightResponseSampleToJSON(value?: CreateListingBulkCrosspostPreflightResponseSample | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'price': value.price,
    'currency': value.currency,
  };
}

