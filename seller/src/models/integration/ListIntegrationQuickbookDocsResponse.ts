import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationQuickbookDocsItem,
  ListIntegrationQuickbookDocsItemFromJSON,
  ListIntegrationQuickbookDocsItemFromJSONTyped,
  ListIntegrationQuickbookDocsItemToJSON,
} from './ListIntegrationQuickbookDocsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationQuickbookDocsResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationQuickbookDocsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationQuickbookDocsResponseFromJSON(json: any): ListIntegrationQuickbookDocsResponse {
  return ListIntegrationQuickbookDocsResponseFromJSONTyped(json, false);
}

export function ListIntegrationQuickbookDocsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationQuickbookDocsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationQuickbookDocsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationQuickbookDocsResponseToJSON(value?: ListIntegrationQuickbookDocsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationQuickbookDocsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

