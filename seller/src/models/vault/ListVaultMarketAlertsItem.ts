import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAlertsItem {
  id: string;
  createdAt: Date;
  userId: string;
  firedAt?: Date | null;
  thresholdCents: number;
  bookKey: string;
  direction: string;
}

export function ListVaultMarketAlertsItemFromJSON(json: any): ListVaultMarketAlertsItem {
  return ListVaultMarketAlertsItemFromJSONTyped(json, false);
}

export function ListVaultMarketAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAlertsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'firedAt': !exists(json, 'firedAt') ? undefined : (json['firedAt'] === null ? null : new Date(json['firedAt'])),
    'thresholdCents': json['thresholdCents'],
    'bookKey': json['bookKey'],
    'direction': json['direction'],
  };
}

export function ListVaultMarketAlertsItemToJSON(value?: ListVaultMarketAlertsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'firedAt': value.firedAt === undefined ? undefined : (value.firedAt === null ? null : value.firedAt.toISOString()),
    'thresholdCents': value.thresholdCents,
    'bookKey': value.bookKey,
    'direction': value.direction,
  };
}

