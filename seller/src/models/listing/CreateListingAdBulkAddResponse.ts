import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingAdBulkAddItem,
  CreateListingAdBulkAddItemFromJSON,
  CreateListingAdBulkAddItemFromJSONTyped,
  CreateListingAdBulkAddItemToJSON,
} from './CreateListingAdBulkAddItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface CreateListingAdBulkAddResponse {
  /**
   * The rows.
   */
  data: Array<CreateListingAdBulkAddItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function CreateListingAdBulkAddResponseFromJSON(json: any): CreateListingAdBulkAddResponse {
  return CreateListingAdBulkAddResponseFromJSONTyped(json, false);
}

export function CreateListingAdBulkAddResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdBulkAddResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(CreateListingAdBulkAddItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateListingAdBulkAddResponseToJSON(value?: CreateListingAdBulkAddResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(CreateListingAdBulkAddItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

