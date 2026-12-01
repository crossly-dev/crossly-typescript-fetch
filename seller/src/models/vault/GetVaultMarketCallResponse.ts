import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCallItem,
  GetVaultMarketCallItemFromJSON,
  GetVaultMarketCallItemFromJSONTyped,
  GetVaultMarketCallItemToJSON,
} from './GetVaultMarketCallItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface GetVaultMarketCallResponse {
  /**
   * The rows.
   */
  data: Array<GetVaultMarketCallItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function GetVaultMarketCallResponseFromJSON(json: any): GetVaultMarketCallResponse {
  return GetVaultMarketCallResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCallResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetVaultMarketCallItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function GetVaultMarketCallResponseToJSON(value?: GetVaultMarketCallResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetVaultMarketCallItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

