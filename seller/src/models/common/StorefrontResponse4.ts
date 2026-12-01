import { exists, mapValues } from '../../runtime.ts';
import {
  ListStorefrontSectionsItem,
  ListStorefrontSectionsItemFromJSON,
  ListStorefrontSectionsItemFromJSONTyped,
  ListStorefrontSectionsItemToJSON,
} from '../storefront/ListStorefrontSectionsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from './Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface StorefrontResponse4 {
  /**
   * The rows.
   */
  data: Array<ListStorefrontSectionsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function StorefrontResponse4FromJSON(json: any): StorefrontResponse4 {
  return StorefrontResponse4FromJSONTyped(json, false);
}

export function StorefrontResponse4FromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse4 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListStorefrontSectionsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function StorefrontResponse4ToJSON(value?: StorefrontResponse4 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListStorefrontSectionsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

