import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketShareSeryAppraisalsItem,
  ListVaultMarketShareSeryAppraisalsItemFromJSON,
  ListVaultMarketShareSeryAppraisalsItemFromJSONTyped,
  ListVaultMarketShareSeryAppraisalsItemToJSON,
} from './ListVaultMarketShareSeryAppraisalsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListVaultMarketShareSeryAppraisalsResponse {
  /**
   * The rows.
   */
  data: Array<ListVaultMarketShareSeryAppraisalsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListVaultMarketShareSeryAppraisalsResponseFromJSON(json: any): ListVaultMarketShareSeryAppraisalsResponse {
  return ListVaultMarketShareSeryAppraisalsResponseFromJSONTyped(json, false);
}

export function ListVaultMarketShareSeryAppraisalsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareSeryAppraisalsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListVaultMarketShareSeryAppraisalsResponseToJSON(value?: ListVaultMarketShareSeryAppraisalsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListVaultMarketShareSeryAppraisalsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

