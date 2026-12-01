import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerFollowingSellerSeenResponseData,
  CreateBuyerFollowingSellerSeenResponseDataFromJSON,
  CreateBuyerFollowingSellerSeenResponseDataFromJSONTyped,
  CreateBuyerFollowingSellerSeenResponseDataToJSON,
} from './CreateBuyerFollowingSellerSeenResponseData.ts';

export interface CreateBuyerFollowingSellerSeenResponse {
  data: CreateBuyerFollowingSellerSeenResponseData;
}

export function CreateBuyerFollowingSellerSeenResponseFromJSON(json: any): CreateBuyerFollowingSellerSeenResponse {
  return CreateBuyerFollowingSellerSeenResponseFromJSONTyped(json, false);
}

export function CreateBuyerFollowingSellerSeenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFollowingSellerSeenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerFollowingSellerSeenResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerFollowingSellerSeenResponseToJSON(value?: CreateBuyerFollowingSellerSeenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerFollowingSellerSeenResponseDataToJSON(value.data),
  };
}

