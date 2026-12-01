import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorExperienceKeysItem,
  ListCreatorExperienceKeysItemFromJSON,
  ListCreatorExperienceKeysItemFromJSONTyped,
  ListCreatorExperienceKeysItemToJSON,
} from './ListCreatorExperienceKeysItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListCreatorExperienceKeysResponse {
  /**
   * The rows.
   */
  data: Array<ListCreatorExperienceKeysItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListCreatorExperienceKeysResponseFromJSON(json: any): ListCreatorExperienceKeysResponse {
  return ListCreatorExperienceKeysResponseFromJSONTyped(json, false);
}

export function ListCreatorExperienceKeysResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorExperienceKeysResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListCreatorExperienceKeysItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListCreatorExperienceKeysResponseToJSON(value?: ListCreatorExperienceKeysResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListCreatorExperienceKeysItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

