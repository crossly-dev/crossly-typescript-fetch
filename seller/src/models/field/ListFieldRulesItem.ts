import { exists, mapValues } from '../../runtime.ts';
export interface ListFieldRulesItem {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  platform: string;
  accountSlot?: number | null;
  enabled: boolean;
  position: number;
  target: string;
  targetKey?: string | null;
  stopAfter: boolean;
}

export function ListFieldRulesItemFromJSON(json: any): ListFieldRulesItem {
  return ListFieldRulesItemFromJSONTyped(json, false);
}

export function ListFieldRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFieldRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'platform': json['platform'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'enabled': json['enabled'],
    'position': json['position'],
    'target': json['target'],
    'targetKey': !exists(json, 'targetKey') ? undefined : json['targetKey'],
    'stopAfter': json['stopAfter'],
  };
}

export function ListFieldRulesItemToJSON(value?: ListFieldRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'enabled': value.enabled,
    'position': value.position,
    'target': value.target,
    'targetKey': value.targetKey,
    'stopAfter': value.stopAfter,
  };
}

