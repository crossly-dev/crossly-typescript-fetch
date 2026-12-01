import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingCertResponseData,
  GetBuyerListingCertResponseDataFromJSON,
  GetBuyerListingCertResponseDataFromJSONTyped,
  GetBuyerListingCertResponseDataToJSON,
} from './GetBuyerListingCertResponseData.ts';

export interface GetBuyerListingCertResponse {
  data?: GetBuyerListingCertResponseData | null;
}

export function GetBuyerListingCertResponseFromJSON(json: any): GetBuyerListingCertResponse {
  return GetBuyerListingCertResponseFromJSONTyped(json, false);
}

export function GetBuyerListingCertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingCertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerListingCertResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingCertResponseToJSON(value?: GetBuyerListingCertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingCertResponseDataToJSON(value.data),
  };
}

