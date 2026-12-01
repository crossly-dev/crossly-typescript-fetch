import { exists, mapValues } from '../../runtime.ts';
import {
  ListSponsoredAdListingsItem,
  ListSponsoredAdListingsItemFromJSON,
  ListSponsoredAdListingsItemFromJSONTyped,
  ListSponsoredAdListingsItemToJSON,
} from './ListSponsoredAdListingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSponsoredAdListingsResponse {
  /**
   * The rows.
   */
  data: Array<ListSponsoredAdListingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSponsoredAdListingsResponseFromJSON(json: any): ListSponsoredAdListingsResponse {
  return ListSponsoredAdListingsResponseFromJSONTyped(json, false);
}

export function ListSponsoredAdListingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdListingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSponsoredAdListingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSponsoredAdListingsResponseToJSON(value?: ListSponsoredAdListingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSponsoredAdListingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

