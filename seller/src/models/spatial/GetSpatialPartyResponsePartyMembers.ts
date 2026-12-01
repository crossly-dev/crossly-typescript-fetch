import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPartyResponsePartyMembers {
  userId: string;
  name: string;
  role: GetSpatialPartyResponsePartyMembersRoleEnum;
  joinedAt: string;
  /**
   * The PLACE they are in right now (base slug), or null when not in the world. Party-only.
   */
  place?: string | null;
  placeName?: string | null;
  /**
   * Which copy of that place (1 = the place itself).
   */
  copy?: number | null;
}

export enum GetSpatialPartyResponsePartyMembersRoleEnum {
  Member = 'member',
  Leader = 'leader'
}

export function GetSpatialPartyResponsePartyMembersFromJSON(json: any): GetSpatialPartyResponsePartyMembers {
  return GetSpatialPartyResponsePartyMembersFromJSONTyped(json, false);
}

export function GetSpatialPartyResponsePartyMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPartyResponsePartyMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'role': json['role'],
    'joinedAt': json['joinedAt'],
    'place': !exists(json, 'place') ? undefined : json['place'],
    'placeName': !exists(json, 'placeName') ? undefined : json['placeName'],
    'copy': !exists(json, 'copy') ? undefined : json['copy'],
  };
}

export function GetSpatialPartyResponsePartyMembersToJSON(value?: GetSpatialPartyResponsePartyMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'role': value.role,
    'joinedAt': value.joinedAt,
    'place': value.place,
    'placeName': value.placeName,
    'copy': value.copy,
  };
}

