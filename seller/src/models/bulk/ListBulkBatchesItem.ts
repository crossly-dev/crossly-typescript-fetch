import { exists, mapValues } from '../../runtime.ts';
export interface ListBulkBatchesItem {
  id: string;
  mode: string;
  createdAt: Date;
  userId: string;
  status: string;
  lastError?: string | null;
  stage: string;
  startedAt?: Date | null;
  finishedAt?: Date | null;
  totalItems: number;
  failedItems: number;
  backSourceImageUrl?: string | null;
  backFlipAxis?: string | null;
  vertical: string;
  preset?: string | null;
  identifyRoute: string;
  destinations: Array<string>;
  resolvedItems: number;
}

export function ListBulkBatchesItemFromJSON(json: any): ListBulkBatchesItem {
  return ListBulkBatchesItemFromJSONTyped(json, false);
}

export function ListBulkBatchesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBulkBatchesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'mode': json['mode'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'stage': json['stage'],
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'finishedAt': !exists(json, 'finishedAt') ? undefined : (json['finishedAt'] === null ? null : new Date(json['finishedAt'])),
    'totalItems': json['totalItems'],
    'failedItems': json['failedItems'],
    'backSourceImageUrl': !exists(json, 'backSourceImageUrl') ? undefined : json['backSourceImageUrl'],
    'backFlipAxis': !exists(json, 'backFlipAxis') ? undefined : json['backFlipAxis'],
    'vertical': json['vertical'],
    'preset': !exists(json, 'preset') ? undefined : json['preset'],
    'identifyRoute': json['identifyRoute'],
    'destinations': json['destinations'],
    'resolvedItems': json['resolvedItems'],
  };
}

export function ListBulkBatchesItemToJSON(value?: ListBulkBatchesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'mode': value.mode,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'status': value.status,
    'lastError': value.lastError,
    'stage': value.stage,
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'finishedAt': value.finishedAt === undefined ? undefined : (value.finishedAt === null ? null : value.finishedAt.toISOString()),
    'totalItems': value.totalItems,
    'failedItems': value.failedItems,
    'backSourceImageUrl': value.backSourceImageUrl,
    'backFlipAxis': value.backFlipAxis,
    'vertical': value.vertical,
    'preset': value.preset,
    'identifyRoute': value.identifyRoute,
    'destinations': value.destinations,
    'resolvedItems': value.resolvedItems,
  };
}

