import { exists, mapValues } from '../../runtime.ts';
/**
 * Counts per reason over the whole selection (blocked[] is a sample).
 */
export interface CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
  categoryNotAllowed?: number | null;
  missingFields?: number | null;
  alreadyListed?: number | null;
  noTitle?: number | null;
}

export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSON(json: any): CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
  return CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'categoryNotAllowed': !exists(json, 'category_not_allowed') ? undefined : json['category_not_allowed'],
    'missingFields': !exists(json, 'missing_fields') ? undefined : json['missing_fields'],
    'alreadyListed': !exists(json, 'already_listed') ? undefined : json['already_listed'],
    'noTitle': !exists(json, 'no_title') ? undefined : json['no_title'],
  };
}

export function CreateListingBulkCrosspostPreflightResponseAccountsBlockedCountsToJSON(value?: CreateListingBulkCrosspostPreflightResponseAccountsBlockedCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category_not_allowed': value.categoryNotAllowed,
    'missing_fields': value.missingFields,
    'already_listed': value.alreadyListed,
    'no_title': value.noTitle,
  };
}

