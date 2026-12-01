import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerClubResponseData,
  GetBuyerSellerClubResponseDataFromJSON,
  GetBuyerSellerClubResponseDataFromJSONTyped,
  GetBuyerSellerClubResponseDataToJSON,
} from './GetBuyerSellerClubResponseData.ts';

export interface GetBuyerSellerClubResponse {
  data?: GetBuyerSellerClubResponseData | null;
}

export function GetBuyerSellerClubResponseFromJSON(json: any): GetBuyerSellerClubResponse {
  return GetBuyerSellerClubResponseFromJSONTyped(json, false);
}

export function GetBuyerSellerClubResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerClubResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerSellerClubResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerSellerClubResponseToJSON(value?: GetBuyerSellerClubResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerSellerClubResponseDataToJSON(value.data),
  };
}

