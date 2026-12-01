import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppsItem,
  ListDeveloperAppsItemFromJSON,
  ListDeveloperAppsItemFromJSONTyped,
  ListDeveloperAppsItemToJSON,
} from './ListDeveloperAppsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListDeveloperAppsResponse {
  /**
   * The rows.
   */
  data: Array<ListDeveloperAppsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListDeveloperAppsResponseFromJSON(json: any): ListDeveloperAppsResponse {
  return ListDeveloperAppsResponseFromJSONTyped(json, false);
}

export function ListDeveloperAppsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDeveloperAppsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListDeveloperAppsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListDeveloperAppsResponseToJSON(value?: ListDeveloperAppsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListDeveloperAppsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

