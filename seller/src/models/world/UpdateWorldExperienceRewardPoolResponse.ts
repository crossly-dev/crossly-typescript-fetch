import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardDepositResponseDataPool,
  CreateWorldExperienceRewardDepositResponseDataPoolFromJSON,
  CreateWorldExperienceRewardDepositResponseDataPoolFromJSONTyped,
  CreateWorldExperienceRewardDepositResponseDataPoolToJSON,
} from './CreateWorldExperienceRewardDepositResponseDataPool.ts';

export interface UpdateWorldExperienceRewardPoolResponse {
  data: CreateWorldExperienceRewardDepositResponseDataPool;
}

export function UpdateWorldExperienceRewardPoolResponseFromJSON(json: any): UpdateWorldExperienceRewardPoolResponse {
  return UpdateWorldExperienceRewardPoolResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceRewardPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceRewardDepositResponseDataPoolFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceRewardPoolResponseToJSON(value?: UpdateWorldExperienceRewardPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceRewardDepositResponseDataPoolToJSON(value.data),
  };
}

