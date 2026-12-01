import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataNext {
  id: string;
  name: string;
  toNext?: number | null;
}

export function GetLoyaltyProgramMemberResponseDataNextFromJSON(json: any): GetLoyaltyProgramMemberResponseDataNext {
  return GetLoyaltyProgramMemberResponseDataNextFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'toNext': !exists(json, 'toNext') ? undefined : json['toNext'],
  };
}

export function GetLoyaltyProgramMemberResponseDataNextToJSON(value?: GetLoyaltyProgramMemberResponseDataNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'toNext': value.toNext,
  };
}

