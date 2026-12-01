import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3MarketplaceKeysItem,
  ListWeb3MarketplaceKeysItemFromJSON,
  ListWeb3MarketplaceKeysItemFromJSONTyped,
  ListWeb3MarketplaceKeysItemToJSON,
} from './ListWeb3MarketplaceKeysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWeb3MarketplaceKeysResponse {
  /**
   * The rows.
   */
  data: Array<ListWeb3MarketplaceKeysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWeb3MarketplaceKeysResponseFromJSON(json: any): ListWeb3MarketplaceKeysResponse {
  return ListWeb3MarketplaceKeysResponseFromJSONTyped(json, false);
}

export function ListWeb3MarketplaceKeysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3MarketplaceKeysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWeb3MarketplaceKeysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWeb3MarketplaceKeysResponseToJSON(value?: ListWeb3MarketplaceKeysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWeb3MarketplaceKeysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

