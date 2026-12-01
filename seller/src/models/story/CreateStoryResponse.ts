import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoryItem,
  CreateStoryItemFromJSON,
  CreateStoryItemFromJSONTyped,
  CreateStoryItemToJSON,
} from './CreateStoryItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreateStoryResponse {
  /**
   * The rows.
   */
  data: Array<CreateStoryItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreateStoryResponseFromJSON(json: any): CreateStoryResponse {
  return CreateStoryResponseFromJSONTyped(json, false);
}

export function CreateStoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateStoryItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateStoryResponseToJSON(value?: CreateStoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateStoryItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

