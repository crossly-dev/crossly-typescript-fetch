import { exists, mapValues } from '../../runtime.ts';
import {
  ListGradingRateCardItem,
  ListGradingRateCardItemFromJSON,
  ListGradingRateCardItemFromJSONTyped,
  ListGradingRateCardItemToJSON,
} from './ListGradingRateCardItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListGradingRateCardResponse {
  /**
   * The rows.
   */
  data: Array<ListGradingRateCardItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListGradingRateCardResponseFromJSON(json: any): ListGradingRateCardResponse {
  return ListGradingRateCardResponseFromJSONTyped(json, false);
}

export function ListGradingRateCardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGradingRateCardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListGradingRateCardItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListGradingRateCardResponseToJSON(value?: ListGradingRateCardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListGradingRateCardItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

