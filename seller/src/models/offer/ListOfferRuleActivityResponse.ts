import { exists, mapValues } from '../../runtime.ts';
import {
  ListOfferRuleActivityItem,
  ListOfferRuleActivityItemFromJSON,
  ListOfferRuleActivityItemFromJSONTyped,
  ListOfferRuleActivityItemToJSON,
} from './ListOfferRuleActivityItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListOfferRuleActivityResponse {
  /**
   * The rows.
   */
  data: Array<ListOfferRuleActivityItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListOfferRuleActivityResponseFromJSON(json: any): ListOfferRuleActivityResponse {
  return ListOfferRuleActivityResponseFromJSONTyped(json, false);
}

export function ListOfferRuleActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRuleActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListOfferRuleActivityItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListOfferRuleActivityResponseToJSON(value?: ListOfferRuleActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListOfferRuleActivityItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

