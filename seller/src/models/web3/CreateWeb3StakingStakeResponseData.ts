import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3StakingStakeResponseData {
  tierSlug: string;
  stakedBaseUnits: string;
}

export function CreateWeb3StakingStakeResponseDataFromJSON(json: any): CreateWeb3StakingStakeResponseData {
  return CreateWeb3StakingStakeResponseDataFromJSONTyped(json, false);
}

export function CreateWeb3StakingStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StakingStakeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierSlug': json['tierSlug'],
    'stakedBaseUnits': json['stakedBaseUnits'],
  };
}

export function CreateWeb3StakingStakeResponseDataToJSON(value?: CreateWeb3StakingStakeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tierSlug': value.tierSlug,
    'stakedBaseUnits': value.stakedBaseUnits,
  };
}

