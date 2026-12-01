import { exists, mapValues } from '../../runtime.ts';
import {
  ListCrmIntegrationsItem,
  ListCrmIntegrationsItemFromJSON,
  ListCrmIntegrationsItemFromJSONTyped,
  ListCrmIntegrationsItemToJSON,
} from './ListCrmIntegrationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCrmIntegrationsResponse {
  /**
   * The rows.
   */
  data: Array<ListCrmIntegrationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCrmIntegrationsResponseFromJSON(json: any): ListCrmIntegrationsResponse {
  return ListCrmIntegrationsResponseFromJSONTyped(json, false);
}

export function ListCrmIntegrationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCrmIntegrationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCrmIntegrationsResponseToJSON(value?: ListCrmIntegrationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCrmIntegrationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

