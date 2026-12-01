import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmAttestationsItem,
  ListCosmAttestationsItemFromJSON,
  ListCosmAttestationsItemFromJSONTyped,
  ListCosmAttestationsItemToJSON,
} from './ListCosmAttestationsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmAttestationsResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmAttestationsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmAttestationsResponseFromJSON(json: any): ListCosmAttestationsResponse {
  return ListCosmAttestationsResponseFromJSONTyped(json, false);
}

export function ListCosmAttestationsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmAttestationsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmAttestationsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmAttestationsResponseToJSON(value?: ListCosmAttestationsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmAttestationsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

