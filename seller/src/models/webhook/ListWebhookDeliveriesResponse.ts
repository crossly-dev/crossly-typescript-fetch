import { exists, mapValues } from '../../runtime.ts';
import {
  ListWebhookDeliveriesItem,
  ListWebhookDeliveriesItemFromJSON,
  ListWebhookDeliveriesItemFromJSONTyped,
  ListWebhookDeliveriesItemToJSON,
} from './ListWebhookDeliveriesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWebhookDeliveriesResponse {
  /**
   * The rows.
   */
  data: Array<ListWebhookDeliveriesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWebhookDeliveriesResponseFromJSON(json: any): ListWebhookDeliveriesResponse {
  return ListWebhookDeliveriesResponseFromJSONTyped(json, false);
}

export function ListWebhookDeliveriesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookDeliveriesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWebhookDeliveriesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWebhookDeliveriesResponseToJSON(value?: ListWebhookDeliveriesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWebhookDeliveriesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

