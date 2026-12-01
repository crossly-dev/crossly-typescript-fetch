import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3HolderPerksItem,
  ListWeb3HolderPerksItemFromJSON,
  ListWeb3HolderPerksItemFromJSONTyped,
  ListWeb3HolderPerksItemToJSON,
} from './ListWeb3HolderPerksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3HolderPerksResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3HolderPerksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3HolderPerksResponseFromJSON(json: any): ListWeb3HolderPerksResponse {
  return ListWeb3HolderPerksResponseFromJSONTyped(json, false);
}

export function ListWeb3HolderPerksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3HolderPerksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3HolderPerksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3HolderPerksResponseToJSON(value?: ListWeb3HolderPerksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3HolderPerksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

