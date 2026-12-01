import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataGrants {
  id: string;
  perkType: string;
  perkId: string;
  status: string;
  note?: string | null;
  grantedAt: string;
}

export function GetLoyaltyProgramMemberResponseDataGrantsFromJSON(json: any): GetLoyaltyProgramMemberResponseDataGrants {
  return GetLoyaltyProgramMemberResponseDataGrantsFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataGrantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataGrants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'perkType': json['perkType'],
    'perkId': json['perkId'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'grantedAt': json['grantedAt'],
  };
}

export function GetLoyaltyProgramMemberResponseDataGrantsToJSON(value?: GetLoyaltyProgramMemberResponseDataGrants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'perkType': value.perkType,
    'perkId': value.perkId,
    'status': value.status,
    'note': value.note,
    'grantedAt': value.grantedAt,
  };
}

