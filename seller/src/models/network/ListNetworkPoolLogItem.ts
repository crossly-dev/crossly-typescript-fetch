import { exists, mapValues } from '../../runtime.ts';
export interface ListNetworkPoolLogItem {
  id: string;
  platform: string;
  actionType: string;
  ruleId?: string | null;
  targetUserId: string;
  engagerUserId: string;
  targetListingId?: string | null;
  targetPlatformListingId?: string | null;
  performedAt: Date;
}

export function ListNetworkPoolLogItemFromJSON(json: any): ListNetworkPoolLogItem {
  return ListNetworkPoolLogItemFromJSONTyped(json, false);
}

export function ListNetworkPoolLogItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNetworkPoolLogItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'actionType': json['actionType'],
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'targetUserId': json['targetUserId'],
    'engagerUserId': json['engagerUserId'],
    'targetListingId': !exists(json, 'targetListingId') ? undefined : json['targetListingId'],
    'targetPlatformListingId': !exists(json, 'targetPlatformListingId') ? undefined : json['targetPlatformListingId'],
    'performedAt': (new Date(json['performedAt'])),
  };
}

export function ListNetworkPoolLogItemToJSON(value?: ListNetworkPoolLogItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'actionType': value.actionType,
    'ruleId': value.ruleId,
    'targetUserId': value.targetUserId,
    'engagerUserId': value.engagerUserId,
    'targetListingId': value.targetListingId,
    'targetPlatformListingId': value.targetPlatformListingId,
    'performedAt': (value.performedAt.toISOString()),
  };
}

