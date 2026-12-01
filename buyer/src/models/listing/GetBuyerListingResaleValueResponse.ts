import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingResaleValueResponseData,
  GetBuyerListingResaleValueResponseDataFromJSON,
  GetBuyerListingResaleValueResponseDataFromJSONTyped,
  GetBuyerListingResaleValueResponseDataToJSON,
} from './GetBuyerListingResaleValueResponseData.ts';

export interface GetBuyerListingResaleValueResponse {
  data?: GetBuyerListingResaleValueResponseData | null;
}

export function GetBuyerListingResaleValueResponseFromJSON(json: any): GetBuyerListingResaleValueResponse {
  return GetBuyerListingResaleValueResponseFromJSONTyped(json, false);
}

export function GetBuyerListingResaleValueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingResaleValueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerListingResaleValueResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingResaleValueResponseToJSON(value?: GetBuyerListingResaleValueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingResaleValueResponseDataToJSON(value.data),
  };
}

