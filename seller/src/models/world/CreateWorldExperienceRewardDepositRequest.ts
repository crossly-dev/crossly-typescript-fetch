import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceRewardDepositRequest {
  amountCents: number;
  idempotencyKey: string;
}

export function CreateWorldExperienceRewardDepositRequestFromJSON(json: any): CreateWorldExperienceRewardDepositRequest {
  return CreateWorldExperienceRewardDepositRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDepositRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDepositRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'idempotencyKey': json['idempotencyKey'],
  };
}

export function CreateWorldExperienceRewardDepositRequestToJSON(value?: CreateWorldExperienceRewardDepositRequest | null): any {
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

