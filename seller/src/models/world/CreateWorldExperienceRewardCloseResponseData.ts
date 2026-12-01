import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardCloseResponseDataPool,
  CreateWorldExperienceRewardCloseResponseDataPoolFromJSON,
  CreateWorldExperienceRewardCloseResponseDataPoolFromJSONTyped,
  CreateWorldExperienceRewardCloseResponseDataPoolToJSON,
} from './CreateWorldExperienceRewardCloseResponseDataPool.ts';

export interface CreateWorldExperienceRewardCloseResponseData {
  refundedCents: number;
  returnedToCardCents: number;
  pool?: CreateWorldExperienceRewardCloseResponseDataPool | null;
}

export function CreateWorldExperienceRewardCloseResponseDataFromJSON(json: any): CreateWorldExperienceRewardCloseResponseData {
  return CreateWorldExperienceRewardCloseResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardCloseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardCloseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundedCents': json['refundedCents'],
    'returnedToCardCents': json['returnedToCardCents'],
    'pool': !exists(json, 'pool') ? undefined : CreateWorldExperienceRewardCloseResponseDataPoolFromJSON(json['pool']),
  };
}

export function CreateWorldExperienceRewardCloseResponseDataToJSON(value?: CreateWorldExperienceRewardCloseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundedCents': value.refundedCents,
    'returnedToCardCents': value.returnedToCardCents,
    'pool': CreateWorldExperienceRewardCloseResponseDataPoolToJSON(value.pool),
  };
}

