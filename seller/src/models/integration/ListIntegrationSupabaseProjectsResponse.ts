import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationSupabaseProjectsItem,
  ListIntegrationSupabaseProjectsItemFromJSON,
  ListIntegrationSupabaseProjectsItemFromJSONTyped,
  ListIntegrationSupabaseProjectsItemToJSON,
} from './ListIntegrationSupabaseProjectsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationSupabaseProjectsResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationSupabaseProjectsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationSupabaseProjectsResponseFromJSON(json: any): ListIntegrationSupabaseProjectsResponse {
  return ListIntegrationSupabaseProjectsResponseFromJSONTyped(json, false);
}

export function ListIntegrationSupabaseProjectsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSupabaseProjectsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationSupabaseProjectsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationSupabaseProjectsResponseToJSON(value?: ListIntegrationSupabaseProjectsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationSupabaseProjectsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

