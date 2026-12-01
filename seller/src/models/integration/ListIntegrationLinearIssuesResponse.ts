import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationLinearIssuesItem,
  ListIntegrationLinearIssuesItemFromJSON,
  ListIntegrationLinearIssuesItemFromJSONTyped,
  ListIntegrationLinearIssuesItemToJSON,
} from './ListIntegrationLinearIssuesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationLinearIssuesResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationLinearIssuesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationLinearIssuesResponseFromJSON(json: any): ListIntegrationLinearIssuesResponse {
  return ListIntegrationLinearIssuesResponseFromJSONTyped(json, false);
}

export function ListIntegrationLinearIssuesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearIssuesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationLinearIssuesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationLinearIssuesResponseToJSON(value?: ListIntegrationLinearIssuesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationLinearIssuesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

