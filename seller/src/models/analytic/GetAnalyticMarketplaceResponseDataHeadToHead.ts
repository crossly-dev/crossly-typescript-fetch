import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceResponseDataHeadToHead {
  platforms: Array<string>;
  sharedListings: number;
  soldOn: { [key: string]: any; };
  realizedVsAsk: { [key: string]: any; };
  medianDaysToSell: { [key: string]: any; };
  netPerSaleCents: { [key: string]: any; };
}

export function GetAnalyticMarketplaceResponseDataHeadToHeadFromJSON(json: any): GetAnalyticMarketplaceResponseDataHeadToHead {
  return GetAnalyticMarketplaceResponseDataHeadToHeadFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataHeadToHeadFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataHeadToHead {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'sharedListings': json['sharedListings'],
    'soldOn': json['soldOn'],
    'realizedVsAsk': json['realizedVsAsk'],
    'medianDaysToSell': json['medianDaysToSell'],
    'netPerSaleCents': json['netPerSaleCents'],
  };
}

export function GetAnalyticMarketplaceResponseDataHeadToHeadToJSON(value?: GetAnalyticMarketplaceResponseDataHeadToHead | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'sharedListings': value.sharedListings,
    'soldOn': value.soldOn,
    'realizedVsAsk': value.realizedVsAsk,
    'medianDaysToSell': value.medianDaysToSell,
    'netPerSaleCents': value.netPerSaleCents,
  };
}

