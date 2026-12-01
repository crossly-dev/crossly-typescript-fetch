import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyProgramMemberPointsItem {
  id: string;
  source: string;
  points: number;
  line: string;
  at: string;
}

export function ListLoyaltyProgramMemberPointsItemFromJSON(json: any): ListLoyaltyProgramMemberPointsItem {
  return ListLoyaltyProgramMemberPointsItemFromJSONTyped(json, false);
}

export function ListLoyaltyProgramMemberPointsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramMemberPointsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'points': json['points'],
    'line': json['line'],
    'at': json['at'],
  };
}

export function ListLoyaltyProgramMemberPointsItemToJSON(value?: ListLoyaltyProgramMemberPointsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'points': value.points,
    'line': value.line,
    'at': value.at,
  };
}

