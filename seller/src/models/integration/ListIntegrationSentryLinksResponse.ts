import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationSentryLinksItem,
  ListIntegrationSentryLinksItemFromJSON,
  ListIntegrationSentryLinksItemFromJSONTyped,
  ListIntegrationSentryLinksItemToJSON,
} from './ListIntegrationSentryLinksItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationSentryLinksResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationSentryLinksItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationSentryLinksResponseFromJSON(json: any): ListIntegrationSentryLinksResponse {
  return ListIntegrationSentryLinksResponseFromJSONTyped(json, false);
}

export function ListIntegrationSentryLinksResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSentryLinksResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationSentryLinksItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationSentryLinksResponseToJSON(value?: ListIntegrationSentryLinksResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationSentryLinksItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

