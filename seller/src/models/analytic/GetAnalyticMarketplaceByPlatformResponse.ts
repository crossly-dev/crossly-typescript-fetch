import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseData,
  GetAnalyticMarketplaceByPlatformResponseDataFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseData.ts';

export interface GetAnalyticMarketplaceByPlatformResponse {
  data: GetAnalyticMarketplaceByPlatformResponseData;
}

export function GetAnalyticMarketplaceByPlatformResponseFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponse {
  return GetAnalyticMarketplaceByPlatformResponseFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticMarketplaceByPlatformResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticMarketplaceByPlatformResponseToJSON(value?: GetAnalyticMarketplaceByPlatformResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticMarketplaceByPlatformResponseDataToJSON(value.data),
  };
}

