import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketProductRelatedResponseDataBreadcrumb,
  GetMarketProductRelatedResponseDataBreadcrumbFromJSON,
  GetMarketProductRelatedResponseDataBreadcrumbFromJSONTyped,
  GetMarketProductRelatedResponseDataBreadcrumbToJSON,
} from './GetMarketProductRelatedResponseDataBreadcrumb.ts';
import {
  GetMarketProductRelatedResponseDataExplore,
  GetMarketProductRelatedResponseDataExploreFromJSON,
  GetMarketProductRelatedResponseDataExploreFromJSONTyped,
  GetMarketProductRelatedResponseDataExploreToJSON,
} from './GetMarketProductRelatedResponseDataExplore.ts';
import {
  GetMarketProductRelatedResponseDataRails,
  GetMarketProductRelatedResponseDataRailsFromJSON,
  GetMarketProductRelatedResponseDataRailsFromJSONTyped,
  GetMarketProductRelatedResponseDataRailsToJSON,
} from './GetMarketProductRelatedResponseDataRails.ts';
import {
  GetMarketProductRelatedResponseDataSearches,
  GetMarketProductRelatedResponseDataSearchesFromJSON,
  GetMarketProductRelatedResponseDataSearchesFromJSONTyped,
  GetMarketProductRelatedResponseDataSearchesToJSON,
} from './GetMarketProductRelatedResponseDataSearches.ts';

export interface GetMarketProductRelatedResponseData {
  skuId: string;
  /**
   * Market › department › category › brand › model › product.
   */
  breadcrumb: Array<GetMarketProductRelatedResponseDataBreadcrumb>;
  rails: Array<GetMarketProductRelatedResponseDataRails>;
  explore: Array<GetMarketProductRelatedResponseDataExplore>;
  searches: Array<GetMarketProductRelatedResponseDataSearches>;
}

export function GetMarketProductRelatedResponseDataFromJSON(json: any): GetMarketProductRelatedResponseData {
  return GetMarketProductRelatedResponseDataFromJSONTyped(json, false);
}

export function GetMarketProductRelatedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'breadcrumb': ((json['breadcrumb'] as Array<any>).map(GetMarketProductRelatedResponseDataBreadcrumbFromJSON)),
    'rails': ((json['rails'] as Array<any>).map(GetMarketProductRelatedResponseDataRailsFromJSON)),
    'explore': ((json['explore'] as Array<any>).map(GetMarketProductRelatedResponseDataExploreFromJSON)),
    'searches': ((json['searches'] as Array<any>).map(GetMarketProductRelatedResponseDataSearchesFromJSON)),
  };
}

export function GetMarketProductRelatedResponseDataToJSON(value?: GetMarketProductRelatedResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'breadcrumb': ((value.breadcrumb as Array<any>).map(GetMarketProductRelatedResponseDataBreadcrumbToJSON)),
    'rails': ((value.rails as Array<any>).map(GetMarketProductRelatedResponseDataRailsToJSON)),
    'explore': ((value.explore as Array<any>).map(GetMarketProductRelatedResponseDataExploreToJSON)),
    'searches': ((value.searches as Array<any>).map(GetMarketProductRelatedResponseDataSearchesToJSON)),
  };
}

