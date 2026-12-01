import { exists, mapValues } from '../../runtime.ts';
import {
  ListWebhookTypesItem,
  ListWebhookTypesItemFromJSON,
  ListWebhookTypesItemFromJSONTyped,
  ListWebhookTypesItemToJSON,
} from './ListWebhookTypesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWebhookTypesResponse {
  /**
   * The rows.
   */
  data: Array<ListWebhookTypesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWebhookTypesResponseFromJSON(json: any): ListWebhookTypesResponse {
  return ListWebhookTypesResponseFromJSONTyped(json, false);
}

export function ListWebhookTypesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookTypesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWebhookTypesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWebhookTypesResponseToJSON(value?: ListWebhookTypesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWebhookTypesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

