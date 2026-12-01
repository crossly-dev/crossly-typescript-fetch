import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkAutomationResponseDataRows {
  listingId: string;
  title?: string | null;
  /**
   * At least one marketplace copy will be acted on.
   */
  eligible: boolean;
  /**
   * The marketplaces it runs on.
   */
  platforms: Array<string>;
  /**
   * Why a copy (or the whole listing) is left out.
   */
  skipped: Array<{ [key: string]: any; }>;
  /**
   * offer_likers: the discount sent, in percent off the price now.
   */
  percentOff?: number | null;
  /**
   * offer_likers: the offer price; price_drop: the new price (cents, on the listing's own price).
   */
  priceCents?: number | null;
}

export function CreateListingBulkAutomationResponseDataRowsFromJSON(json: any): CreateListingBulkAutomationResponseDataRows {
  return CreateListingBulkAutomationResponseDataRowsFromJSONTyped(json, false);
}

export function CreateListingBulkAutomationResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'eligible': json['eligible'],
    'platforms': json['platforms'],
    'skipped': json['skipped'],
    'percentOff': !exists(json, 'percentOff') ? undefined : json['percentOff'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
  };
}

export function CreateListingBulkAutomationResponseDataRowsToJSON(value?: CreateListingBulkAutomationResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'title': value.title,
    'eligible': value.eligible,
    'platforms': value.platforms,
    'skipped': value.skipped,
    'percentOff': value.percentOff,
    'priceCents': value.priceCents,
  };
}

