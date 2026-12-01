import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionOwnAppsItem,
  ListConnectionOwnAppsItemFromJSON,
  ListConnectionOwnAppsItemFromJSONTyped,
  ListConnectionOwnAppsItemToJSON,
} from './ListConnectionOwnAppsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListConnectionOwnAppsResponse {
  /**
   * The rows.
   */
  data: Array<ListConnectionOwnAppsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListConnectionOwnAppsResponseFromJSON(json: any): ListConnectionOwnAppsResponse {
  return ListConnectionOwnAppsResponseFromJSONTyped(json, false);
}

export function ListConnectionOwnAppsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionOwnAppsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListConnectionOwnAppsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListConnectionOwnAppsResponseToJSON(value?: ListConnectionOwnAppsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListConnectionOwnAppsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

