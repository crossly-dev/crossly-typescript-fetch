import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataEvents {
  id: string;
  kind: string;
  data: { [key: string]: any; };
  at: string;
}

export function GetLoyaltyProgramMemberResponseDataEventsFromJSON(json: any): GetLoyaltyProgramMemberResponseDataEvents {
  return GetLoyaltyProgramMemberResponseDataEventsFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'data': json['data'],
    'at': json['at'],
  };
}

export function GetLoyaltyProgramMemberResponseDataEventsToJSON(value?: GetLoyaltyProgramMemberResponseDataEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'data': value.data,
    'at': value.at,
  };
}

