import { exists, mapValues } from '../../runtime.ts';
import {
  ListEmailProvidersItem,
  ListEmailProvidersItemFromJSON,
  ListEmailProvidersItemFromJSONTyped,
  ListEmailProvidersItemToJSON,
} from './ListEmailProvidersItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListEmailProvidersResponse {
  /**
   * The rows.
   */
  data: Array<ListEmailProvidersItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListEmailProvidersResponseFromJSON(json: any): ListEmailProvidersResponse {
  return ListEmailProvidersResponseFromJSONTyped(json, false);
}

export function ListEmailProvidersResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmailProvidersResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListEmailProvidersItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListEmailProvidersResponseToJSON(value?: ListEmailProvidersResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListEmailProvidersItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

