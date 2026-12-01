import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingPoolUnstakeRequest {
  shares: string;
  idempotencyKey: string;
}

export function CreateFundingPoolUnstakeRequestFromJSON(json: any): CreateFundingPoolUnstakeRequest {
  return CreateFundingPoolUnstakeRequestFromJSONTyped(json, false);
}

export function CreateFundingPoolUnstakeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPoolUnstakeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'idempotencyKey': json['idempotencyKey'],
  };
}

export function CreateFundingPoolUnstakeRequestToJSON(value?: CreateFundingPoolUnstakeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
    'idempotencyKey': value.idempotencyKey,
  };
}

