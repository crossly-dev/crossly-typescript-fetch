import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3LaunchPerksItem,
  ListWeb3LaunchPerksItemFromJSON,
  ListWeb3LaunchPerksItemFromJSONTyped,
  ListWeb3LaunchPerksItemToJSON,
} from './ListWeb3LaunchPerksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3LaunchPerksResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3LaunchPerksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3LaunchPerksResponseFromJSON(json: any): ListWeb3LaunchPerksResponse {
  return ListWeb3LaunchPerksResponseFromJSONTyped(json, false);
}

export function ListWeb3LaunchPerksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchPerksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3LaunchPerksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3LaunchPerksResponseToJSON(value?: ListWeb3LaunchPerksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3LaunchPerksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

