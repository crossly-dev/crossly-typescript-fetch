import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingImpactResponseData,
  GetBuyerListingImpactResponseDataFromJSON,
  GetBuyerListingImpactResponseDataFromJSONTyped,
  GetBuyerListingImpactResponseDataToJSON,
} from './GetBuyerListingImpactResponseData.ts';

export interface GetBuyerListingImpactResponse {
  data?: GetBuyerListingImpactResponseData | null;
}

export function GetBuyerListingImpactResponseFromJSON(json: any): GetBuyerListingImpactResponse {
  return GetBuyerListingImpactResponseFromJSONTyped(json, false);
}

export function GetBuyerListingImpactResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingImpactResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerListingImpactResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingImpactResponseToJSON(value?: GetBuyerListingImpactResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingImpactResponseDataToJSON(value.data),
  };
}

