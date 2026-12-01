import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceModerationResponseDataStrikes {
  id: string;
  policyCode: string;
  note: string;
  createdAt: string;
  expiresAt: string;
  active: boolean;
}

export function GetWorldExperienceModerationResponseDataStrikesFromJSON(json: any): GetWorldExperienceModerationResponseDataStrikes {
  return GetWorldExperienceModerationResponseDataStrikesFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataStrikesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataStrikes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'policyCode': json['policyCode'],
    'note': json['note'],
    'createdAt': json['createdAt'],
    'expiresAt': json['expiresAt'],
    'active': json['active'],
  };
}

export function GetWorldExperienceModerationResponseDataStrikesToJSON(value?: GetWorldExperienceModerationResponseDataStrikes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'policyCode': value.policyCode,
    'note': value.note,
    'createdAt': value.createdAt,
    'expiresAt': value.expiresAt,
    'active': value.active,
  };
}

