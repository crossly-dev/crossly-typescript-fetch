import { exists, mapValues } from '../../runtime.ts';
import {
  ListTaxonomyEbayCharitiesItem,
  ListTaxonomyEbayCharitiesItemFromJSON,
  ListTaxonomyEbayCharitiesItemFromJSONTyped,
  ListTaxonomyEbayCharitiesItemToJSON,
} from './ListTaxonomyEbayCharitiesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTaxonomyEbayCharitiesResponse {
  /**
   * The rows.
   */
  data: Array<ListTaxonomyEbayCharitiesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTaxonomyEbayCharitiesResponseFromJSON(json: any): ListTaxonomyEbayCharitiesResponse {
  return ListTaxonomyEbayCharitiesResponseFromJSONTyped(json, false);
}

export function ListTaxonomyEbayCharitiesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomyEbayCharitiesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTaxonomyEbayCharitiesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTaxonomyEbayCharitiesResponseToJSON(value?: ListTaxonomyEbayCharitiesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTaxonomyEbayCharitiesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

