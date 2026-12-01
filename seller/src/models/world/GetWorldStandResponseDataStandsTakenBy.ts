import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStandResponseDataStandsTakenBy {
  dropId: string;
  name: string;
}

export function GetWorldStandResponseDataStandsTakenByFromJSON(json: any): GetWorldStandResponseDataStandsTakenBy {
  return GetWorldStandResponseDataStandsTakenByFromJSONTyped(json, false);
}

export function GetWorldStandResponseDataStandsTakenByFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponseDataStandsTakenBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dropId': json['dropId'],
    'name': json['name'],
  };
}

export function GetWorldStandResponseDataStandsTakenByToJSON(value?: GetWorldStandResponseDataStandsTakenBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dropId': value.dropId,
    'name': value.name,
  };
}

