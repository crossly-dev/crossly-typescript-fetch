import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPurchaseResponseDataExperience {
  id: string;
  name: string;
  iconUrl?: string | null;
}

export function GetWorldPurchaseResponseDataExperienceFromJSON(json: any): GetWorldPurchaseResponseDataExperience {
  return GetWorldPurchaseResponseDataExperienceFromJSONTyped(json, false);
}

export function GetWorldPurchaseResponseDataExperienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponseDataExperience {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
  };
}

export function GetWorldPurchaseResponseDataExperienceToJSON(value?: GetWorldPurchaseResponseDataExperience | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'iconUrl': value.iconUrl,
  };
}

