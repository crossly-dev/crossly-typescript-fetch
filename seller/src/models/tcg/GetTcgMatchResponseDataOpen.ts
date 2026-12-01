import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgMatchResponseDataOpen {
  id: string;
  seat0: string;
  createdAt: Date;
}

export function GetTcgMatchResponseDataOpenFromJSON(json: any): GetTcgMatchResponseDataOpen {
  return GetTcgMatchResponseDataOpenFromJSONTyped(json, false);
}

export function GetTcgMatchResponseDataOpenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgMatchResponseDataOpen {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'seat0': json['seat0'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetTcgMatchResponseDataOpenToJSON(value?: GetTcgMatchResponseDataOpen | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'seat0': value.seat0,
    'createdAt': (value.createdAt.toISOString()),
  };
}

