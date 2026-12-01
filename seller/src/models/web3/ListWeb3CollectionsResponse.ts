import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3CollectionsItem,
  ListWeb3CollectionsItemFromJSON,
  ListWeb3CollectionsItemFromJSONTyped,
  ListWeb3CollectionsItemToJSON,
} from './ListWeb3CollectionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3CollectionsResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3CollectionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3CollectionsResponseFromJSON(json: any): ListWeb3CollectionsResponse {
  return ListWeb3CollectionsResponseFromJSONTyped(json, false);
}

export function ListWeb3CollectionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3CollectionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3CollectionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3CollectionsResponseToJSON(value?: ListWeb3CollectionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3CollectionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

