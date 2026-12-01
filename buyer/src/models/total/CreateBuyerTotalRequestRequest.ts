import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerTotalRequestRequest {
  /**
   * The seller, from a cart line.
   */
  sellerUserId: string;
  /**
   * Optional note to the seller.
   */
  message?: string;
}

export function CreateBuyerTotalRequestRequestFromJSON(json: any): CreateBuyerTotalRequestRequest {
  return CreateBuyerTotalRequestRequestFromJSONTyped(json, false);
}

export function CreateBuyerTotalRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTotalRequestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateBuyerTotalRequestRequestToJSON(value?: CreateBuyerTotalRequestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'message': value.message,
  };
}

