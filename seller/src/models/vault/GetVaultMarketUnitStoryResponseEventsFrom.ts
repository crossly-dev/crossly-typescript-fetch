import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseEventsFrom {
  label: string;
  handle?: string | null;
  profileUrl?: string | null;
  you: boolean;
}

export function GetVaultMarketUnitStoryResponseEventsFromFromJSON(json: any): GetVaultMarketUnitStoryResponseEventsFrom {
  return GetVaultMarketUnitStoryResponseEventsFromFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseEventsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEventsFrom {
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

export function GetVaultMarketUnitStoryResponseEventsFromToJSON(value?: GetVaultMarketUnitStoryResponseEventsFrom | null): any {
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

