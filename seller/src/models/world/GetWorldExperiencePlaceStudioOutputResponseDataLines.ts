import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperiencePlaceStudioOutputResponseDataLines {
  id: number;
  serverId: string;
  test: boolean;
  level: GetWorldExperiencePlaceStudioOutputResponseDataLinesLevelEnum;
  source: string;
  message: string;
  at: string;
}

export enum GetWorldExperiencePlaceStudioOutputResponseDataLinesLevelEnum {
  Info = 'info',
  Error = 'error',
  Warn = 'warn'
}

export function GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSON(json: any): GetWorldExperiencePlaceStudioOutputResponseDataLines {
  return GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioOutputResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'serverId': json['serverId'],
    'test': json['test'],
    'level': json['level'],
    'source': json['source'],
    'message': json['message'],
    'at': json['at'],
  };
}

export function GetWorldExperiencePlaceStudioOutputResponseDataLinesToJSON(value?: GetWorldExperiencePlaceStudioOutputResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'serverId': value.serverId,
    'test': value.test,
    'level': value.level,
    'source': value.source,
    'message': value.message,
    'at': value.at,
  };
}

