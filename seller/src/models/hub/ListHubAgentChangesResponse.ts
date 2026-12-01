import { exists, mapValues } from '../../runtime.ts';
import {
  ListHubAgentChangesItem,
  ListHubAgentChangesItemFromJSON,
  ListHubAgentChangesItemFromJSONTyped,
  ListHubAgentChangesItemToJSON,
} from './ListHubAgentChangesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListHubAgentChangesResponse {
  /**
   * The rows.
   */
  data: Array<ListHubAgentChangesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListHubAgentChangesResponseFromJSON(json: any): ListHubAgentChangesResponse {
  return ListHubAgentChangesResponseFromJSONTyped(json, false);
}

export function ListHubAgentChangesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHubAgentChangesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListHubAgentChangesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListHubAgentChangesResponseToJSON(value?: ListHubAgentChangesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListHubAgentChangesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

