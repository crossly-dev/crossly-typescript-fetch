import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPaperMissionMarkCheckResponseMission {
  count: number;
  target: number;
  done: boolean;
}

export function CreateVaultMarketPaperMissionMarkCheckResponseMissionFromJSON(json: any): CreateVaultMarketPaperMissionMarkCheckResponseMission {
  return CreateVaultMarketPaperMissionMarkCheckResponseMissionFromJSONTyped(json, false);
}

export function CreateVaultMarketPaperMissionMarkCheckResponseMissionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperMissionMarkCheckResponseMission {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'target': json['target'],
    'done': json['done'],
  };
}

export function CreateVaultMarketPaperMissionMarkCheckResponseMissionToJSON(value?: CreateVaultMarketPaperMissionMarkCheckResponseMission | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'target': value.target,
    'done': value.done,
  };
}

