import { exists, mapValues } from '../../runtime.ts';
export interface AnalyticExperimentResponseDataArms {
  id: string;
  label: string;
  listingId?: string | null;
  platformListingId?: string | null;
  platform?: string | null;
  title: string;
  imageUrl?: string | null;
  snapshot: { [key: string]: any; };
  window: { [key: string]: any; };
  exposureDays: number;
  views?: number | null;
  favorites?: number | null;
  offers: number;
  sold: boolean;
  daysToSale?: number | null;
  rates: { [key: string]: any; };
}

export function AnalyticExperimentResponseDataArmsFromJSON(json: any): AnalyticExperimentResponseDataArms {
  return AnalyticExperimentResponseDataArmsFromJSONTyped(json, false);
}

export function AnalyticExperimentResponseDataArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataArms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'snapshot': json['snapshot'],
    'window': json['window'],
    'exposureDays': json['exposureDays'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'offers': json['offers'],
    'sold': json['sold'],
    'daysToSale': !exists(json, 'daysToSale') ? undefined : json['daysToSale'],
    'rates': json['rates'],
  };
}

export function AnalyticExperimentResponseDataArmsToJSON(value?: AnalyticExperimentResponseDataArms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'platform': value.platform,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'snapshot': value.snapshot,
    'window': value.window,
    'exposureDays': value.exposureDays,
    'views': value.views,
    'favorites': value.favorites,
    'offers': value.offers,
    'sold': value.sold,
    'daysToSale': value.daysToSale,
    'rates': value.rates,
  };
}

