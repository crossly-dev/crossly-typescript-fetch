import { exists, mapValues } from '../../runtime.ts';
import {
  ListLayawaysItem,
  ListLayawaysItemFromJSON,
  ListLayawaysItemFromJSONTyped,
  ListLayawaysItemToJSON,
} from './ListLayawaysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLayawaysResponse {
  /**
   * The rows.
   */
  data: Array<ListLayawaysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLayawaysResponseFromJSON(json: any): ListLayawaysResponse {
  return ListLayawaysResponseFromJSONTyped(json, false);
}

export function ListLayawaysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLayawaysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLayawaysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLayawaysResponseToJSON(value?: ListLayawaysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLayawaysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

