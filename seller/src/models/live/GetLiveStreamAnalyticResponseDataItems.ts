import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveStreamAnalyticResponseDataItems {
  platformListingId: string;
  title?: string | null;
  imageUrl?: string | null;
  pins: number;
  /**
   * Seconds the item was pinned, all pins together.
   */
  pinnedSeconds: number;
  auctions: number;
  /**
   * Highest closing bid among its auctions, cents; null without an auction.
   */
  topBidCents?: number | null;
  sold: number;
  grossCents: number;
  /**
   * Average viewers while it was pinned or up for auction; null when no sample covers those windows.
   */
  viewersWhileShown?: number | null;
  /**
   * Units sold per viewer while shown (0..1); null without viewers.
   */
  conversion?: number | null;
}

export function GetLiveStreamAnalyticResponseDataItemsFromJSON(json: any): GetLiveStreamAnalyticResponseDataItems {
  return GetLiveStreamAnalyticResponseDataItemsFromJSONTyped(json, false);
}

export function GetLiveStreamAnalyticResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'pins': json['pins'],
    'pinnedSeconds': json['pinnedSeconds'],
    'auctions': json['auctions'],
    'topBidCents': !exists(json, 'topBidCents') ? undefined : json['topBidCents'],
    'sold': json['sold'],
    'grossCents': json['grossCents'],
    'viewersWhileShown': !exists(json, 'viewersWhileShown') ? undefined : json['viewersWhileShown'],
    'conversion': !exists(json, 'conversion') ? undefined : json['conversion'],
  };
}

export function GetLiveStreamAnalyticResponseDataItemsToJSON(value?: GetLiveStreamAnalyticResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'pins': value.pins,
    'pinnedSeconds': value.pinnedSeconds,
    'auctions': value.auctions,
    'topBidCents': value.topBidCents,
    'sold': value.sold,
    'grossCents': value.grossCents,
    'viewersWhileShown': value.viewersWhileShown,
    'conversion': value.conversion,
  };
}

