import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceOrderedItem,
  GetWorldExperienceOrderedItemFromJSON,
  GetWorldExperienceOrderedItemFromJSONTyped,
  GetWorldExperienceOrderedItemToJSON,
} from './GetWorldExperienceOrderedItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface GetWorldExperienceOrderedResponse {
  /**
   * The rows.
   */
  data: Array<GetWorldExperienceOrderedItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function GetWorldExperienceOrderedResponseFromJSON(json: any): GetWorldExperienceOrderedResponse {
  return GetWorldExperienceOrderedResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceOrderedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceOrderedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetWorldExperienceOrderedItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function GetWorldExperienceOrderedResponseToJSON(value?: GetWorldExperienceOrderedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetWorldExperienceOrderedItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

