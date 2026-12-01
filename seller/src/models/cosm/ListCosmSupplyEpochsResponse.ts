import { exists, mapValues } from '../../runtime.ts';
import {
  ListCosmSupplyEpochsItem,
  ListCosmSupplyEpochsItemFromJSON,
  ListCosmSupplyEpochsItemFromJSONTyped,
  ListCosmSupplyEpochsItemToJSON,
} from './ListCosmSupplyEpochsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCosmSupplyEpochsResponse {
  /**
   * The rows.
   */
  data: Array<ListCosmSupplyEpochsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCosmSupplyEpochsResponseFromJSON(json: any): ListCosmSupplyEpochsResponse {
  return ListCosmSupplyEpochsResponseFromJSONTyped(json, false);
}

export function ListCosmSupplyEpochsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmSupplyEpochsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCosmSupplyEpochsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCosmSupplyEpochsResponseToJSON(value?: ListCosmSupplyEpochsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCosmSupplyEpochsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

