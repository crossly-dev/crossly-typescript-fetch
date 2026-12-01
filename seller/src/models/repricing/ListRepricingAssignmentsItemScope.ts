import { exists, mapValues } from '../../runtime.ts';
import {
  ListRepricingAssignmentsItemScopeOneOf2Filters,
  ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON,
  ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSONTyped,
  ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON,
} from './ListRepricingAssignmentsItemScopeOneOf2Filters.ts';

export interface ListRepricingAssignmentsItemScope {
  kind: string;
  listingIds?: Array<string>;
  category?: string;
  savedViewId?: string;
  /**
   * Stored, not sent: the view's name and its filters at save time.
   */
  name?: string | null;
  filters?: ListRepricingAssignmentsItemScopeOneOf2Filters | null;
}

export function ListRepricingAssignmentsItemScopeFromJSON(json: any): ListRepricingAssignmentsItemScope {
  return ListRepricingAssignmentsItemScopeFromJSONTyped(json, false);
}

export function ListRepricingAssignmentsItemScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemScope {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'savedViewId': !exists(json, 'savedViewId') ? undefined : json['savedViewId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'filters': !exists(json, 'filters') ? undefined : ListRepricingAssignmentsItemScopeOneOf2FiltersFromJSON(json['filters']),
  };
}

export function ListRepricingAssignmentsItemScopeToJSON(value?: ListRepricingAssignmentsItemScope | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'listingIds': value.listingIds,
    'category': value.category,
    'savedViewId': value.savedViewId,
    'name': value.name,
    'filters': ListRepricingAssignmentsItemScopeOneOf2FiltersToJSON(value.filters),
  };
}

