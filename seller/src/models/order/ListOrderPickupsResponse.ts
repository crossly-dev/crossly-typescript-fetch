import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderPickupsItem,
  ListOrderPickupsItemFromJSON,
  ListOrderPickupsItemFromJSONTyped,
  ListOrderPickupsItemToJSON,
} from './ListOrderPickupsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOrderPickupsResponse {
  /**
   * The rows.
   */
  data: Array<ListOrderPickupsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOrderPickupsResponseFromJSON(json: any): ListOrderPickupsResponse {
  return ListOrderPickupsResponseFromJSONTyped(json, false);
}

export function ListOrderPickupsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderPickupsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOrderPickupsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOrderPickupsResponseToJSON(value?: ListOrderPickupsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOrderPickupsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

