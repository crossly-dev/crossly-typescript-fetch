import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffPeopleItem,
  ListWorldStaffPeopleItemFromJSON,
  ListWorldStaffPeopleItemFromJSONTyped,
  ListWorldStaffPeopleItemToJSON,
} from './ListWorldStaffPeopleItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldStaffPeopleResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldStaffPeopleItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldStaffPeopleResponseFromJSON(json: any): ListWorldStaffPeopleResponse {
  return ListWorldStaffPeopleResponseFromJSONTyped(json, false);
}

export function ListWorldStaffPeopleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPeopleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldStaffPeopleItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldStaffPeopleResponseToJSON(value?: ListWorldStaffPeopleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldStaffPeopleItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

