import { exists, mapValues } from '../../runtime.ts';
/**
 * What the rule fired about, for the "Fix it" that turns it into an automation (analytics/insight-actions.ts):
 * the marketplace (fees.platform-high, channel.uncovered, offers.leaving-money), the category
 * (channel.uncovered) and the listing age it counted from (stock.stale); the window a listing should go live in
 * (timing.best-window); the listing and the price a markdown aims at (item.markdown-suggested); the listing, its
 * age and the relist-rewarding marketplace it is live on (item.low-probability). Absent when the rule names none.
 */
export interface GetAnalyticMarketplaceResponseDataInsightsSubject {
  platform?: string | null;
  category?: string | null;
  ageDays?: number | null;
  listingId?: string | null;
  /**
   * The listing's title, so a prefilled page can name it before it loads.
   */
  title?: string | null;
  /**
   * timing.best-window: 0 = Sunday … 6 = Saturday, in the analytics time zone.
   */
  weekday?: number | null;
  /**
   * timing.best-window: the window's first hour (0–23), in the analytics time zone.
   */
  hour?: number | null;
  /**
   * item.markdown-suggested: the price the markdown steps down to.
   */
  priceCents?: number | null;
  /**
   * item.markdown-suggested: the markdown from today's ask, 0..1.
   */
  pctOff?: number | null;
}

export function GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSON(json: any): GetAnalyticMarketplaceResponseDataInsightsSubject {
  return GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataInsightsSubject {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'ageDays': !exists(json, 'ageDays') ? undefined : json['ageDays'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'weekday': !exists(json, 'weekday') ? undefined : json['weekday'],
    'hour': !exists(json, 'hour') ? undefined : json['hour'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'pctOff': !exists(json, 'pctOff') ? undefined : json['pctOff'],
  };
}

export function GetAnalyticMarketplaceResponseDataInsightsSubjectToJSON(value?: GetAnalyticMarketplaceResponseDataInsightsSubject | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'category': value.category,
    'ageDays': value.ageDays,
    'listingId': value.listingId,
    'title': value.title,
    'weekday': value.weekday,
    'hour': value.hour,
    'priceCents': value.priceCents,
    'pctOff': value.pctOff,
  };
}

