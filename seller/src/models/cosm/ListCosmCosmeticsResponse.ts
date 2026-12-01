import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmCosmeticsItem,
  ListCosmCosmeticsItemFromJSON,
  ListCosmCosmeticsItemFromJSONTyped,
  ListCosmCosmeticsItemToJSON,
} from './ListCosmCosmeticsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmCosmeticsResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmCosmeticsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmCosmeticsResponseFromJSON(json: any): ListCosmCosmeticsResponse {
  return ListCosmCosmeticsResponseFromJSONTyped(json, false);
}

export function ListCosmCosmeticsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmCosmeticsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmCosmeticsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmCosmeticsResponseToJSON(value?: ListCosmCosmeticsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmCosmeticsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

