import { exists, mapValues } from '../../runtime.ts';
export interface GetMainStageResponseLiveLineup {
  name: string;
  role: string;
  profile?: string | null;
}

export function GetMainStageResponseLiveLineupFromJSON(json: any): GetMainStageResponseLiveLineup {
  return GetMainStageResponseLiveLineupFromJSONTyped(json, false);
}

export function GetMainStageResponseLiveLineupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseLiveLineup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'role': json['role'],
    'profile': !exists(json, 'profile') ? undefined : json['profile'],
  };
}

export function GetMainStageResponseLiveLineupToJSON(value?: GetMainStageResponseLiveLineup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'role': value.role,
    'profile': value.profile,
  };
}

