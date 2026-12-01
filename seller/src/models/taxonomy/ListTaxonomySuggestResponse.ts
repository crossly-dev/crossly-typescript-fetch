import { exists, mapValues } from '../../runtime.ts';
import {
  ListTaxonomySuggestItem,
  ListTaxonomySuggestItemFromJSON,
  ListTaxonomySuggestItemFromJSONTyped,
  ListTaxonomySuggestItemToJSON,
} from './ListTaxonomySuggestItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListTaxonomySuggestResponse {
  /**
   * The rows.
   */
  data: Array<ListTaxonomySuggestItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListTaxonomySuggestResponseFromJSON(json: any): ListTaxonomySuggestResponse {
  return ListTaxonomySuggestResponseFromJSONTyped(json, false);
}

export function ListTaxonomySuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomySuggestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListTaxonomySuggestItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListTaxonomySuggestResponseToJSON(value?: ListTaxonomySuggestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListTaxonomySuggestItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

