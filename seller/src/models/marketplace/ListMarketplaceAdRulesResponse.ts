import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketplaceAdRulesItem,
  ListMarketplaceAdRulesItemFromJSON,
  ListMarketplaceAdRulesItemFromJSONTyped,
  ListMarketplaceAdRulesItemToJSON,
} from './ListMarketplaceAdRulesItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketplaceAdRulesResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketplaceAdRulesItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketplaceAdRulesResponseFromJSON(json: any): ListMarketplaceAdRulesResponse {
  return ListMarketplaceAdRulesResponseFromJSONTyped(json, false);
}

export function ListMarketplaceAdRulesResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketplaceAdRulesItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketplaceAdRulesResponseToJSON(value?: ListMarketplaceAdRulesResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketplaceAdRulesItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

