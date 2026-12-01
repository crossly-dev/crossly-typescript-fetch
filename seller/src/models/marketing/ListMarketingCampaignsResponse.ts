import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingCampaignsItem,
  ListMarketingCampaignsItemFromJSON,
  ListMarketingCampaignsItemFromJSONTyped,
  ListMarketingCampaignsItemToJSON,
} from './ListMarketingCampaignsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListMarketingCampaignsResponse {
  /**
   * The rows.
   */
  data: Array<ListMarketingCampaignsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListMarketingCampaignsResponseFromJSON(json: any): ListMarketingCampaignsResponse {
  return ListMarketingCampaignsResponseFromJSONTyped(json, false);
}

export function ListMarketingCampaignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListMarketingCampaignsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListMarketingCampaignsResponseToJSON(value?: ListMarketingCampaignsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListMarketingCampaignsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

