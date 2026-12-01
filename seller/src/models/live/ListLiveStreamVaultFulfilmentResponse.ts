import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveStreamVaultFulfilmentItem,
  ListLiveStreamVaultFulfilmentItemFromJSON,
  ListLiveStreamVaultFulfilmentItemFromJSONTyped,
  ListLiveStreamVaultFulfilmentItemToJSON,
} from './ListLiveStreamVaultFulfilmentItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListLiveStreamVaultFulfilmentResponse {
  /**
   * The rows.
   */
  data: Array<ListLiveStreamVaultFulfilmentItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListLiveStreamVaultFulfilmentResponseFromJSON(json: any): ListLiveStreamVaultFulfilmentResponse {
  return ListLiveStreamVaultFulfilmentResponseFromJSONTyped(json, false);
}

export function ListLiveStreamVaultFulfilmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamVaultFulfilmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListLiveStreamVaultFulfilmentItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListLiveStreamVaultFulfilmentResponseToJSON(value?: ListLiveStreamVaultFulfilmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListLiveStreamVaultFulfilmentItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

