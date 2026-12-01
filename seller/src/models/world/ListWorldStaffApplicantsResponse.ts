import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldStaffApplicantsItem,
  ListWorldStaffApplicantsItemFromJSON,
  ListWorldStaffApplicantsItemFromJSONTyped,
  ListWorldStaffApplicantsItemToJSON,
} from './ListWorldStaffApplicantsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListWorldStaffApplicantsResponse {
  /**
   * The rows.
   */
  data: Array<ListWorldStaffApplicantsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListWorldStaffApplicantsResponseFromJSON(json: any): ListWorldStaffApplicantsResponse {
  return ListWorldStaffApplicantsResponseFromJSONTyped(json, false);
}

export function ListWorldStaffApplicantsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListWorldStaffApplicantsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListWorldStaffApplicantsResponseToJSON(value?: ListWorldStaffApplicantsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListWorldStaffApplicantsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

