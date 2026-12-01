import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorRewardMeItem,
  ListCreatorRewardMeItemFromJSON,
  ListCreatorRewardMeItemFromJSONTyped,
  ListCreatorRewardMeItemToJSON,
} from './ListCreatorRewardMeItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorRewardMeResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorRewardMeItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorRewardMeResponseFromJSON(json: any): ListCreatorRewardMeResponse {
  return ListCreatorRewardMeResponseFromJSONTyped(json, false);
}

export function ListCreatorRewardMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorRewardMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorRewardMeItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorRewardMeResponseToJSON(value?: ListCreatorRewardMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorRewardMeItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

