import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalResponseDataEvents {
  id: string;
  kind: string;
  actor: string;
  data: { [key: string]: any; };
  at: string;
}

export function GetRentalResponseDataEventsFromJSON(json: any): GetRentalResponseDataEvents {
  return GetRentalResponseDataEventsFromJSONTyped(json, false);
}

export function GetRentalResponseDataEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'actor': json['actor'],
    'data': json['data'],
    'at': json['at'],
  };
}

export function GetRentalResponseDataEventsToJSON(value?: GetRentalResponseDataEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'actor': value.actor,
    'data': value.data,
    'at': value.at,
  };
}

