import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingPayShippingLabelRequest {
  amountCents: any | null;
  idempotencyKey: string;
}

export function CreateFundingPayShippingLabelRequestFromJSON(json: any): CreateFundingPayShippingLabelRequest {
  return CreateFundingPayShippingLabelRequestFromJSONTyped(json, false);
}

export function CreateFundingPayShippingLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayShippingLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'idempotencyKey': json['idempotencyKey'],
  };
}

export function CreateFundingPayShippingLabelRequestToJSON(value?: CreateFundingPayShippingLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'idempotencyKey': value.idempotencyKey,
  };
}

