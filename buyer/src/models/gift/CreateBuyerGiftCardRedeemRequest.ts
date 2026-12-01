import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerGiftCardRedeemRequest {
  code: string;
}

export function CreateBuyerGiftCardRedeemRequestFromJSON(json: any): CreateBuyerGiftCardRedeemRequest {
  return CreateBuyerGiftCardRedeemRequestFromJSONTyped(json, false);
}

export function CreateBuyerGiftCardRedeemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRedeemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
  };
}

export function CreateBuyerGiftCardRedeemRequestToJSON(value?: CreateBuyerGiftCardRedeemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
  };
}

