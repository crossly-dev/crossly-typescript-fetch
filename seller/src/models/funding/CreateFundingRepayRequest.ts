import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingRepayRequest {
  amountCents: number;
  idempotencyKey: string;
  source?: CreateFundingRepayRequestSourceEnum;
}

export enum CreateFundingRepayRequestSourceEnum {
  Card = 'card',
  Cbx = 'cbx',
  Balance = 'balance',
  Checkout = 'checkout'
}

export function CreateFundingRepayRequestFromJSON(json: any): CreateFundingRepayRequest {
  return CreateFundingRepayRequestFromJSONTyped(json, false);
}

export function CreateFundingRepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'idempotencyKey': json['idempotencyKey'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function CreateFundingRepayRequestToJSON(value?: CreateFundingRepayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'idempotencyKey': value.idempotencyKey,
    'source': value.source,
  };
}

