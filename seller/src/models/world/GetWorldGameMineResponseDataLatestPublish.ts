import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameMineResponseDataLatestPublish {
  id: string;
  state: string;
  versionNumber?: number | null;
  rolloutPercent: number;
  reviewNote?: string | null;
  at: string;
}

export function GetWorldGameMineResponseDataLatestPublishFromJSON(json: any): GetWorldGameMineResponseDataLatestPublish {
  return GetWorldGameMineResponseDataLatestPublishFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataLatestPublishFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataLatestPublish {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'state': json['state'],
    'versionNumber': !exists(json, 'versionNumber') ? undefined : json['versionNumber'],
    'rolloutPercent': json['rolloutPercent'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'at': json['at'],
  };
}

export function GetWorldGameMineResponseDataLatestPublishToJSON(value?: GetWorldGameMineResponseDataLatestPublish | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'state': value.state,
    'versionNumber': value.versionNumber,
    'rolloutPercent': value.rolloutPercent,
    'reviewNote': value.reviewNote,
    'at': value.at,
  };
}

