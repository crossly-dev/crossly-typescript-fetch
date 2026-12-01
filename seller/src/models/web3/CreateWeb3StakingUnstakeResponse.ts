import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3StakingUnstakeResponseData,
  CreateWeb3StakingUnstakeResponseDataFromJSON,
  CreateWeb3StakingUnstakeResponseDataFromJSONTyped,
  CreateWeb3StakingUnstakeResponseDataToJSON,
} from './CreateWeb3StakingUnstakeResponseData.ts';

export interface CreateWeb3StakingUnstakeResponse {
  data: CreateWeb3StakingUnstakeResponseData;
}

export function CreateWeb3StakingUnstakeResponseFromJSON(json: any): CreateWeb3StakingUnstakeResponse {
  return CreateWeb3StakingUnstakeResponseFromJSONTyped(json, false);
}

export function CreateWeb3StakingUnstakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StakingUnstakeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWeb3StakingUnstakeResponseDataFromJSON(json['data']),
  };
}

export function CreateWeb3StakingUnstakeResponseToJSON(value?: CreateWeb3StakingUnstakeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWeb3StakingUnstakeResponseDataToJSON(value.data),
  };
}

