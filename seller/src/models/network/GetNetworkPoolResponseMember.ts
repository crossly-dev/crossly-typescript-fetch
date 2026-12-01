import { exists, mapValues } from '../../runtime.ts';
export interface GetNetworkPoolResponseMember {
  id: string;
  userId: string;
  joinedAt: Date;
  platforms: string;
  shareEnabled: boolean;
  followEnabled: boolean;
  likeEnabled: boolean;
  lastEngagementAt?: Date | null;
  engagementsPerformed: number;
  engagementsReceived: number;
  flaggedUntil?: Date | null;
}

export function GetNetworkPoolResponseMemberFromJSON(json: any): GetNetworkPoolResponseMember {
  return GetNetworkPoolResponseMemberFromJSONTyped(json, false);
}

export function GetNetworkPoolResponseMemberFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNetworkPoolResponseMember {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'joinedAt': (new Date(json['joinedAt'])),
    'platforms': json['platforms'],
    'shareEnabled': json['shareEnabled'],
    'followEnabled': json['followEnabled'],
    'likeEnabled': json['likeEnabled'],
    'lastEngagementAt': !exists(json, 'lastEngagementAt') ? undefined : (json['lastEngagementAt'] === null ? null : new Date(json['lastEngagementAt'])),
    'engagementsPerformed': json['engagementsPerformed'],
    'engagementsReceived': json['engagementsReceived'],
    'flaggedUntil': !exists(json, 'flaggedUntil') ? undefined : (json['flaggedUntil'] === null ? null : new Date(json['flaggedUntil'])),
  };
}

export function GetNetworkPoolResponseMemberToJSON(value?: GetNetworkPoolResponseMember | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'joinedAt': (value.joinedAt.toISOString()),
    'platforms': value.platforms,
    'shareEnabled': value.shareEnabled,
    'followEnabled': value.followEnabled,
    'likeEnabled': value.likeEnabled,
    'lastEngagementAt': value.lastEngagementAt === undefined ? undefined : (value.lastEngagementAt === null ? null : value.lastEngagementAt.toISOString()),
    'engagementsPerformed': value.engagementsPerformed,
    'engagementsReceived': value.engagementsReceived,
    'flaggedUntil': value.flaggedUntil === undefined ? undefined : (value.flaggedUntil === null ? null : value.flaggedUntil.toISOString()),
  };
}

