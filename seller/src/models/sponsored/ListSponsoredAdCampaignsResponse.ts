import { exists, mapValues } from '../../runtime.ts';
import {
  ListSponsoredAdCampaignsItem,
  ListSponsoredAdCampaignsItemFromJSON,
  ListSponsoredAdCampaignsItemFromJSONTyped,
  ListSponsoredAdCampaignsItemToJSON,
} from './ListSponsoredAdCampaignsItem.ts';
import {
  Pagination,
  PaginationFromJSON,
  PaginationFromJSONTyped,
  PaginationToJSON,
} from '../common/Pagination.ts';

/**
 * The canonical collection envelope. The array is ALWAYS under `data`, never under the noun — so one accessor works for every list endpoint.
 */
export interface ListSponsoredAdCampaignsResponse {
  /**
   * The rows.
   */
  data: Array<ListSponsoredAdCampaignsItem>;
  pagination?: Pagination;
  /**
   * Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty.
   */
  meta?: { [key: string]: object; };
}

export function ListSponsoredAdCampaignsResponseFromJSON(json: any): ListSponsoredAdCampaignsResponse {
  return ListSponsoredAdCampaignsResponseFromJSONTyped(json, false);
}

export function ListSponsoredAdCampaignsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdCampaignsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(ListSponsoredAdCampaignsItemFromJSON)),
    'pagination': !exists(json, 'pagination') ? undefined : PaginationFromJSON(json['pagination']),
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function ListSponsoredAdCampaignsResponseToJSON(value?: ListSponsoredAdCampaignsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(ListSponsoredAdCampaignsItemToJSON)),
    'pagination': PaginationToJSON(value.pagination),
    'meta': value.meta,
  };
}

