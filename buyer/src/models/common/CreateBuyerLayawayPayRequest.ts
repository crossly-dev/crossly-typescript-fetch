import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLayawayPayRequest {
  amountCents?: number;
}

export function CreateBuyerLayawayPayRequestFromJSON(json: any): CreateBuyerLayawayPayRequest {
  return CreateBuyerLayawayPayRequestFromJSONTyped(json, false);
}

export function CreateBuyerLayawayPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLayawayPayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function CreateBuyerLayawayPayRequestToJSON(value?: CreateBuyerLayawayPayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
  };
}

