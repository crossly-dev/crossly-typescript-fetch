import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingMagicFillRequest {
  platform: string;
  /**
   * Seller's own words, treated as authoritative by the category + facet
   * pickers. See services/listings/magic-fill.ts.
   */
  note?: string;
}

export function CreateListingMagicFillRequestFromJSON(json: any): CreateListingMagicFillRequest {
  return CreateListingMagicFillRequestFromJSONTyped(json, false);
}

export function CreateListingMagicFillRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMagicFillRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateListingMagicFillRequestToJSON(value?: CreateListingMagicFillRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'note': value.note,
  };
}

