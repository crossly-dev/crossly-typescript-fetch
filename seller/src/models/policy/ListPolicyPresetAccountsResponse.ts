import { exists, mapValues } from '../../runtime.ts';
import {
  ListPolicyPresetAccountsItem,
  ListPolicyPresetAccountsItemFromJSON,
  ListPolicyPresetAccountsItemFromJSONTyped,
  ListPolicyPresetAccountsItemToJSON,
} from './ListPolicyPresetAccountsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListPolicyPresetAccountsResponse {
  /**
   * The rows.
   */
  data: Array<ListPolicyPresetAccountsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListPolicyPresetAccountsResponseFromJSON(json: any): ListPolicyPresetAccountsResponse {
  return ListPolicyPresetAccountsResponseFromJSONTyped(json, false);
}

export function ListPolicyPresetAccountsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPolicyPresetAccountsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListPolicyPresetAccountsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListPolicyPresetAccountsResponseToJSON(value?: ListPolicyPresetAccountsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListPolicyPresetAccountsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

