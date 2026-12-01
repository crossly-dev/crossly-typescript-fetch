import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardDepositResponseDataPool,
  CreateWorldExperienceRewardDepositResponseDataPoolFromJSON,
  CreateWorldExperienceRewardDepositResponseDataPoolFromJSONTyped,
  CreateWorldExperienceRewardDepositResponseDataPoolToJSON,
} from './CreateWorldExperienceRewardDepositResponseDataPool.ts';

export interface CreateWorldExperienceRewardDepositResponseData {
  depositId: string;
  amountCents: number;
  duplicate: boolean;
  pool: CreateWorldExperienceRewardDepositResponseDataPool;
}

export function CreateWorldExperienceRewardDepositResponseDataFromJSON(json: any): CreateWorldExperienceRewardDepositResponseData {
  return CreateWorldExperienceRewardDepositResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDepositResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDepositResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'depositId': json['depositId'],
    'amountCents': json['amountCents'],
    'duplicate': json['duplicate'],
    'pool': CreateWorldExperienceRewardDepositResponseDataPoolFromJSON(json['pool']),
  };
}

export function CreateWorldExperienceRewardDepositResponseDataToJSON(value?: CreateWorldExperienceRewardDepositResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'depositId': value.depositId,
    'amountCents': value.amountCents,
    'duplicate': value.duplicate,
    'pool': CreateWorldExperienceRewardDepositResponseDataPoolToJSON(value.pool),
  };
}

