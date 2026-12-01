import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3RankingsItem,
  ListWeb3RankingsItemFromJSON,
  ListWeb3RankingsItemFromJSONTyped,
  ListWeb3RankingsItemToJSON,
} from './ListWeb3RankingsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3RankingsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3RankingsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3RankingsResponseFromJSON(json: any): ListWeb3RankingsResponse {
  return ListWeb3RankingsResponseFromJSONTyped(json, false);
}

export function ListWeb3RankingsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3RankingsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3RankingsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3RankingsResponseToJSON(value?: ListWeb3RankingsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3RankingsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

