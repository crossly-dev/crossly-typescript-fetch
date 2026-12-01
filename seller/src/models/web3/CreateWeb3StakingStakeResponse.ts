import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3StakingStakeResponseData,
  CreateWeb3StakingStakeResponseDataFromJSON,
  CreateWeb3StakingStakeResponseDataFromJSONTyped,
  CreateWeb3StakingStakeResponseDataToJSON,
} from './CreateWeb3StakingStakeResponseData.ts';

export interface CreateWeb3StakingStakeResponse {
  data: CreateWeb3StakingStakeResponseData;
}

export function CreateWeb3StakingStakeResponseFromJSON(json: any): CreateWeb3StakingStakeResponse {
  return CreateWeb3StakingStakeResponseFromJSONTyped(json, false);
}

export function CreateWeb3StakingStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StakingStakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWeb3StakingStakeResponseDataFromJSON(json['data']),
  };
}

export function CreateWeb3StakingStakeResponseToJSON(value?: CreateWeb3StakingStakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWeb3StakingStakeResponseDataToJSON(value.data),
  };
}

