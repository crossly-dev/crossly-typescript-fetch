import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameMineResponseDataModeration {
  state: string;
  reason?: string | null;
  at?: string | null;
}

export function GetWorldGameMineResponseDataModerationFromJSON(json: any): GetWorldGameMineResponseDataModeration {
  return GetWorldGameMineResponseDataModerationFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataModerationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataModeration {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'at': !exists(json, 'at') ? undefined : json['at'],
  };
}

export function GetWorldGameMineResponseDataModerationToJSON(value?: GetWorldGameMineResponseDataModeration | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'reason': value.reason,
    'at': value.at,
  };
}

