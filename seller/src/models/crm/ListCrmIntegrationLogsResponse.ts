import { exists, mapValues } from '../../runtime.ts';
import {
  ListCrmIntegrationLogsItem,
  ListCrmIntegrationLogsItemFromJSON,
  ListCrmIntegrationLogsItemFromJSONTyped,
  ListCrmIntegrationLogsItemToJSON,
} from './ListCrmIntegrationLogsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCrmIntegrationLogsResponse {
  /**
   * The rows.
   */
  data: Array<ListCrmIntegrationLogsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCrmIntegrationLogsResponseFromJSON(json: any): ListCrmIntegrationLogsResponse {
  return ListCrmIntegrationLogsResponseFromJSONTyped(json, false);
}

export function ListCrmIntegrationLogsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationLogsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCrmIntegrationLogsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCrmIntegrationLogsResponseToJSON(value?: ListCrmIntegrationLogsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCrmIntegrationLogsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

