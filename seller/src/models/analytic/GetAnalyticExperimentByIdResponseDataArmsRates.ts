import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticExperimentByIdResponseDataArmsRates {
  sale?: number | null;
  favoriteRate?: number | null;
  viewToOfferRate?: number | null;
  viewsPerDay?: number | null;
  favoritesPerDay?: number | null;
  offersPerDay?: number | null;
}

export function GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArmsRates {
  return GetAnalyticExperimentByIdResponseDataArmsRatesFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseDataArmsRatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArmsRates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sale': !exists(json, 'sale') ? undefined : json['sale'],
    'favoriteRate': !exists(json, 'favorite_rate') ? undefined : json['favorite_rate'],
    'viewToOfferRate': !exists(json, 'view_to_offer_rate') ? undefined : json['view_to_offer_rate'],
    'viewsPerDay': !exists(json, 'views_per_day') ? undefined : json['views_per_day'],
    'favoritesPerDay': !exists(json, 'favorites_per_day') ? undefined : json['favorites_per_day'],
    'offersPerDay': !exists(json, 'offers_per_day') ? undefined : json['offers_per_day'],
  };
}

export function GetAnalyticExperimentByIdResponseDataArmsRatesToJSON(value?: GetAnalyticExperimentByIdResponseDataArmsRates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sale': value.sale,
    'favorite_rate': value.favoriteRate,
    'view_to_offer_rate': value.viewToOfferRate,
    'views_per_day': value.viewsPerDay,
    'favorites_per_day': value.favoritesPerDay,
    'offers_per_day': value.offersPerDay,
  };
}

