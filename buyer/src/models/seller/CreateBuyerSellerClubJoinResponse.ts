import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerSellerClubJoinResponseData,
  CreateBuyerSellerClubJoinResponseDataFromJSON,
  CreateBuyerSellerClubJoinResponseDataFromJSONTyped,
  CreateBuyerSellerClubJoinResponseDataToJSON,
} from './CreateBuyerSellerClubJoinResponseData.ts';

export interface CreateBuyerSellerClubJoinResponse {
  data: CreateBuyerSellerClubJoinResponseData;
}

export function CreateBuyerSellerClubJoinResponseFromJSON(json: any): CreateBuyerSellerClubJoinResponse {
  return CreateBuyerSellerClubJoinResponseFromJSONTyped(json, false);
}

export function CreateBuyerSellerClubJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerSellerClubJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerSellerClubJoinResponseToJSON(value?: CreateBuyerSellerClubJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerSellerClubJoinResponseDataToJSON(value.data),
  };
}

