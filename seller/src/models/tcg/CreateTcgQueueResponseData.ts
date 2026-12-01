import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgQueueResponseData {
  status: string;
  matchId: any | null;
}

export function CreateTcgQueueResponseDataFromJSON(json: any): CreateTcgQueueResponseData {
  return CreateTcgQueueResponseDataFromJSONTyped(json, false);
}

export function CreateTcgQueueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgQueueResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'matchId': json['matchId'],
  };
}

export function CreateTcgQueueResponseDataToJSON(value?: CreateTcgQueueResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'matchId': value.matchId,
  };
}

