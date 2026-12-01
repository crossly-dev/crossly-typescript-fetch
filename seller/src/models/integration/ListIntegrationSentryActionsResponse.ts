import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationSentryActionsItem,
  ListIntegrationSentryActionsItemFromJSON,
  ListIntegrationSentryActionsItemFromJSONTyped,
  ListIntegrationSentryActionsItemToJSON,
} from './ListIntegrationSentryActionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationSentryActionsResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationSentryActionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationSentryActionsResponseFromJSON(json: any): ListIntegrationSentryActionsResponse {
  return ListIntegrationSentryActionsResponseFromJSONTyped(json, false);
}

export function ListIntegrationSentryActionsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSentryActionsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationSentryActionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationSentryActionsResponseToJSON(value?: ListIntegrationSentryActionsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationSentryActionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

