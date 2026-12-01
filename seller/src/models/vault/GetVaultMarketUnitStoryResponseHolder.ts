import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseHolder {
  label: string;
  handle?: string | null;
  profileUrl?: string | null;
  you: boolean;
}

export function GetVaultMarketUnitStoryResponseHolderFromJSON(json: any): GetVaultMarketUnitStoryResponseHolder {
  return GetVaultMarketUnitStoryResponseHolderFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseHolder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'profileUrl': !exists(json, 'profileUrl') ? undefined : json['profileUrl'],
    'you': json['you'],
  };
}

export function GetVaultMarketUnitStoryResponseHolderToJSON(value?: GetVaultMarketUnitStoryResponseHolder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'handle': value.handle,
    'profileUrl': value.profileUrl,
    'you': value.you,
  };
}

