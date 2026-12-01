import { exists, mapValues } from '../../runtime.ts';
import {
  ListNotificationIntegrationsItem,
  ListNotificationIntegrationsItemFromJSON,
  ListNotificationIntegrationsItemFromJSONTyped,
  ListNotificationIntegrationsItemToJSON,
} from './ListNotificationIntegrationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListNotificationIntegrationsResponse {
  /**
   * The rows.
   */
  data: Array<ListNotificationIntegrationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListNotificationIntegrationsResponseFromJSON(json: any): ListNotificationIntegrationsResponse {
  return ListNotificationIntegrationsResponseFromJSONTyped(json, false);
}

export function ListNotificationIntegrationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNotificationIntegrationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListNotificationIntegrationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListNotificationIntegrationsResponseToJSON(value?: ListNotificationIntegrationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListNotificationIntegrationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

