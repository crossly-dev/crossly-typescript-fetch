import { exists, mapValues } from '../../runtime.ts';
export interface GetGameHuntBuildResponseDataProblemsItem {
  objectId?: any | null;
  message: string;
}

export function GetGameHuntBuildResponseDataProblemsItemFromJSON(json: any): GetGameHuntBuildResponseDataProblemsItem {
  return GetGameHuntBuildResponseDataProblemsItemFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseDataProblemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataProblemsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'objectId': !exists(json, 'objectId') ? undefined : json['objectId'],
    'message': json['message'],
  };
}

export function GetGameHuntBuildResponseDataProblemsItemToJSON(value?: GetGameHuntBuildResponseDataProblemsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'objectId': value.objectId,
    'message': value.message,
  };
}

