import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationLinearTeamsItem,
  ListIntegrationLinearTeamsItemFromJSON,
  ListIntegrationLinearTeamsItemFromJSONTyped,
  ListIntegrationLinearTeamsItemToJSON,
} from './ListIntegrationLinearTeamsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationLinearTeamsResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationLinearTeamsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationLinearTeamsResponseFromJSON(json: any): ListIntegrationLinearTeamsResponse {
  return ListIntegrationLinearTeamsResponseFromJSONTyped(json, false);
}

export function ListIntegrationLinearTeamsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationLinearTeamsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationLinearTeamsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationLinearTeamsResponseToJSON(value?: ListIntegrationLinearTeamsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationLinearTeamsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

