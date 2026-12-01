import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostRequestDrip,
  CreateListingBulkCrosspostRequestDripFromJSON,
  CreateListingBulkCrosspostRequestDripFromJSONTyped,
  CreateListingBulkCrosspostRequestDripToJSON,
} from './CreateListingBulkCrosspostRequestDrip.ts';
import {
  CreateListingBulkDeleteRequestFilters,
  CreateListingBulkDeleteRequestFiltersFromJSON,
  CreateListingBulkDeleteRequestFiltersFromJSONTyped,
  CreateListingBulkDeleteRequestFiltersToJSON,
} from './CreateListingBulkDeleteRequestFilters.ts';

export interface CreateListingBulkCrosspostRequest {
  listingIds: Array<string>;
  platforms?: Array<string>;
  /**
   * Same opt-in escape hatch as CrosspostInputSchema — confirms the
   * seller accepts eBay's per-listing overage fee for the listings
   * past the free tier. The server returns 402 with details when
   * the guard would block.
   */
  confirmOverFreeQuota?: boolean;
  filters?: CreateListingBulkDeleteRequestFilters;
  textMode?: CreateListingBulkCrosspostRequestTextModeEnum;
  policyPresetId?: string;
  drip?: CreateListingBulkCrosspostRequestDrip;
  /**
   * Leave out each (listing, marketplace) the listing is already live or pending on. Omitted = false (as before).
   */
  skipListed?: boolean;
}

export enum CreateListingBulkCrosspostRequestTextModeEnum {
  Keep = 'keep',
  ShortenAi = 'shorten_ai',
  WriteAi = 'write_ai'
}

export function CreateListingBulkCrosspostRequestFromJSON(json: any): CreateListingBulkCrosspostRequest {
  return CreateListingBulkCrosspostRequestFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'confirmOverFreeQuota': !exists(json, 'confirmOverFreeQuota') ? undefined : json['confirmOverFreeQuota'],
    'filters': !exists(json, 'filters') ? undefined : CreateListingBulkDeleteRequestFiltersFromJSON(json['filters']),
    'textMode': !exists(json, 'textMode') ? undefined : json['textMode'],
    'policyPresetId': !exists(json, 'policyPresetId') ? undefined : json['policyPresetId'],
    'drip': !exists(json, 'drip') ? undefined : CreateListingBulkCrosspostRequestDripFromJSON(json['drip']),
    'skipListed': !exists(json, 'skipListed') ? undefined : json['skipListed'],
  };
}

export function CreateListingBulkCrosspostRequestToJSON(value?: CreateListingBulkCrosspostRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'platforms': value.platforms,
    'confirmOverFreeQuota': value.confirmOverFreeQuota,
    'filters': CreateListingBulkDeleteRequestFiltersToJSON(value.filters),
    'textMode': value.textMode,
    'policyPresetId': value.policyPresetId,
    'drip': CreateListingBulkCrosspostRequestDripToJSON(value.drip),
    'skipListed': value.skipListed,
  };
}

