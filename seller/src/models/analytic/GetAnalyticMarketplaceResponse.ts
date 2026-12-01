import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceResponseData,
  GetAnalyticMarketplaceResponseDataFromJSON,
  GetAnalyticMarketplaceResponseDataFromJSONTyped,
  GetAnalyticMarketplaceResponseDataToJSON,
} from './GetAnalyticMarketplaceResponseData.ts';

export interface GetAnalyticMarketplaceResponse {
  data: GetAnalyticMarketplaceResponseData;
}

export function GetAnalyticMarketplaceResponseFromJSON(json: any): GetAnalyticMarketplaceResponse {
  return GetAnalyticMarketplaceResponseFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticMarketplaceResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticMarketplaceResponseToJSON(value?: GetAnalyticMarketplaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticMarketplaceResponseDataToJSON(value.data),
  };
}

