import { exists, mapValues } from '../../runtime.ts';
export interface ListListingDiscrepanciesItem {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  platform: string;
  accountSlot: number;
  marketplaceId: string;
  source: string;
  listingId: string;
  lastError?: string | null;
  field: string;
  ourValue?: string | null;
  remoteValue?: string | null;
  firstDetectedAt: Date;
  lastDetectedAt: Date;
  dismissedAt?: Date | null;
  dismissedRemoteValue?: string | null;
}

export function ListListingDiscrepanciesItemFromJSON(json: any): ListListingDiscrepanciesItem {
  return ListListingDiscrepanciesItemFromJSONTyped(json, false);
}

export function ListListingDiscrepanciesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDiscrepanciesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'marketplaceId': json['marketplaceId'],
    'source': json['source'],
    'listingId': json['listingId'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'field': json['field'],
    'ourValue': !exists(json, 'ourValue') ? undefined : json['ourValue'],
    'remoteValue': !exists(json, 'remoteValue') ? undefined : json['remoteValue'],
    'firstDetectedAt': (new Date(json['firstDetectedAt'])),
    'lastDetectedAt': (new Date(json['lastDetectedAt'])),
    'dismissedAt': !exists(json, 'dismissedAt') ? undefined : (json['dismissedAt'] === null ? null : new Date(json['dismissedAt'])),
    'dismissedRemoteValue': !exists(json, 'dismissedRemoteValue') ? undefined : json['dismissedRemoteValue'],
  };
}

export function ListListingDiscrepanciesItemToJSON(value?: ListListingDiscrepanciesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'marketplaceId': value.marketplaceId,
    'source': value.source,
    'listingId': value.listingId,
    'lastError': value.lastError,
    'field': value.field,
    'ourValue': value.ourValue,
    'remoteValue': value.remoteValue,
    'firstDetectedAt': (value.firstDetectedAt.toISOString()),
    'lastDetectedAt': (value.lastDetectedAt.toISOString()),
    'dismissedAt': value.dismissedAt === undefined ? undefined : (value.dismissedAt === null ? null : value.dismissedAt.toISOString()),
    'dismissedRemoteValue': value.dismissedRemoteValue,
  };
}

