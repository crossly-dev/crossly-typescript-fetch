import { exists, mapValues } from '../../runtime.ts';
import {
  ListIntegrationNotionPagesItem,
  ListIntegrationNotionPagesItemFromJSON,
  ListIntegrationNotionPagesItemFromJSONTyped,
  ListIntegrationNotionPagesItemToJSON,
} from './ListIntegrationNotionPagesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListIntegrationNotionPagesResponse {
  /**
   * The rows.
   */
  data: Array<ListIntegrationNotionPagesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListIntegrationNotionPagesResponseFromJSON(json: any): ListIntegrationNotionPagesResponse {
  return ListIntegrationNotionPagesResponseFromJSONTyped(json, false);
}

export function ListIntegrationNotionPagesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationNotionPagesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListIntegrationNotionPagesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListIntegrationNotionPagesResponseToJSON(value?: ListIntegrationNotionPagesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListIntegrationNotionPagesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

