import { exists, mapValues } from '../../runtime.ts';
export interface DeleteConnectionOwnAppResponseData {
  connectionsEnded: number;
}

export function DeleteConnectionOwnAppResponseDataFromJSON(json: any): DeleteConnectionOwnAppResponseData {
  return DeleteConnectionOwnAppResponseDataFromJSONTyped(json, false);
}

export function DeleteConnectionOwnAppResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionOwnAppResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connectionsEnded': json['connectionsEnded'],
  };
}

export function DeleteConnectionOwnAppResponseDataToJSON(value?: DeleteConnectionOwnAppResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connectionsEnded': value.connectionsEnded,
  };
}

