import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentByIdResponseDataArmsRates,
  GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON,
  GetAnalyticExperimentByIdResponseDataArmsRatesFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataArmsRatesToJSON,
} from './GetAnalyticExperimentByIdResponseDataArmsRates.ts';
import {
  GetAnalyticExperimentByIdResponseDataArmsWindow,
  GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON,
  GetAnalyticExperimentByIdResponseDataArmsWindowFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataArmsWindowToJSON,
} from './GetAnalyticExperimentByIdResponseDataArmsWindow.ts';

export interface GetAnalyticExperimentByIdResponseDataArms {
  id: string;
  label: string;
  listingId?: string | null;
  platformListingId?: string | null;
  platform?: string | null;
  title: string;
  imageUrl?: string | null;
  snapshot: { [key: string]: any; };
  window: GetAnalyticExperimentByIdResponseDataArmsWindow;
  exposureDays: number;
  views?: number | null;
  favorites?: number | null;
  offers: number;
  sold: boolean;
  daysToSale?: number | null;
  rates: GetAnalyticExperimentByIdResponseDataArmsRates;
}

export function GetAnalyticExperimentByIdResponseDataArmsFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArms {
  return GetAnalyticExperimentByIdResponseDataArmsFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseDataArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArms {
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
    'window': GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON(json['window']),
    'exposureDays': json['exposureDays'],
    'views': !exists(json, 'views') ? undefined : json['views'],
    'favorites': !exists(json, 'favorites') ? undefined : json['favorites'],
    'offers': json['offers'],
    'sold': json['sold'],
    'daysToSale': !exists(json, 'daysToSale') ? undefined : json['daysToSale'],
    'rates': GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON(json['rates']),
  };
}

export function GetAnalyticExperimentByIdResponseDataArmsToJSON(value?: GetAnalyticExperimentByIdResponseDataArms | null): any {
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
    'window': GetAnalyticExperimentByIdResponseDataArmsWindowToJSON(value.window),
    'exposureDays': value.exposureDays,
    'views': value.views,
    'favorites': value.favorites,
    'offers': value.offers,
    'sold': value.sold,
    'daysToSale': value.daysToSale,
    'rates': GetAnalyticExperimentByIdResponseDataArmsRatesToJSON(value.rates),
  };
}

