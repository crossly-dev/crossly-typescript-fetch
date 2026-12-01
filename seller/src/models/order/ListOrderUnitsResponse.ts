import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderUnitsItem,
  ListOrderUnitsItemFromJSON,
  ListOrderUnitsItemFromJSONTyped,
  ListOrderUnitsItemToJSON,
} from './ListOrderUnitsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderUnitsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderUnitsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderUnitsResponseFromJSON(json: any): ListOrderUnitsResponse {
  return ListOrderUnitsResponseFromJSONTyped(json, false);
}

export function ListOrderUnitsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderUnitsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderUnitsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderUnitsResponseToJSON(value?: ListOrderUnitsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderUnitsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

