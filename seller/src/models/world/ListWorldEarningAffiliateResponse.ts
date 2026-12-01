import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldEarningAffiliateItem,
  ListWorldEarningAffiliateItemFromJSON,
  ListWorldEarningAffiliateItemFromJSONTyped,
  ListWorldEarningAffiliateItemToJSON,
} from './ListWorldEarningAffiliateItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldEarningAffiliateResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldEarningAffiliateItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldEarningAffiliateResponseFromJSON(json: any): ListWorldEarningAffiliateResponse {
  return ListWorldEarningAffiliateResponseFromJSONTyped(json, false);
}

export function ListWorldEarningAffiliateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningAffiliateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldEarningAffiliateItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldEarningAffiliateResponseToJSON(value?: ListWorldEarningAffiliateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldEarningAffiliateItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

