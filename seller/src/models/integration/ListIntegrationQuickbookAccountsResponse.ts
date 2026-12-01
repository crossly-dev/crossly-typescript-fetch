import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookAccountsItem,
  ListIntegrationQuickbookAccountsItemFromJSON,
  ListIntegrationQuickbookAccountsItemFromJSONTyped,
  ListIntegrationQuickbookAccountsItemToJSON,
} from './ListIntegrationQuickbookAccountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationQuickbookAccountsResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationQuickbookAccountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationQuickbookAccountsResponseFromJSON(json: any): ListIntegrationQuickbookAccountsResponse {
  return ListIntegrationQuickbookAccountsResponseFromJSONTyped(json, false);
}

export function ListIntegrationQuickbookAccountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookAccountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationQuickbookAccountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationQuickbookAccountsResponseToJSON(value?: ListIntegrationQuickbookAccountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationQuickbookAccountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

