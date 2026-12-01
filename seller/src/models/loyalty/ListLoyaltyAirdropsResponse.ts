import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyAirdropsItem,
  ListLoyaltyAirdropsItemFromJSON,
  ListLoyaltyAirdropsItemFromJSONTyped,
  ListLoyaltyAirdropsItemToJSON,
} from './ListLoyaltyAirdropsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLoyaltyAirdropsResponse {
  /**
   * The rows.
   */
  data: Array<ListLoyaltyAirdropsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLoyaltyAirdropsResponseFromJSON(json: any): ListLoyaltyAirdropsResponse {
  return ListLoyaltyAirdropsResponseFromJSONTyped(json, false);
}

export function ListLoyaltyAirdropsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyAirdropsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLoyaltyAirdropsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLoyaltyAirdropsResponseToJSON(value?: ListLoyaltyAirdropsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLoyaltyAirdropsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

