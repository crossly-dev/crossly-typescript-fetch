import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerTogetherResponseDataMembers {
  name: string;
  me: boolean;
}

export function GetBuyerTogetherResponseDataMembersFromJSON(json: any): GetBuyerTogetherResponseDataMembers {
  return GetBuyerTogetherResponseDataMembersFromJSONTyped(json, false);
}

export function GetBuyerTogetherResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerTogetherResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'me': json['me'],
  };
}

export function GetBuyerTogetherResponseDataMembersToJSON(value?: GetBuyerTogetherResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'me': value.me,
  };
}

