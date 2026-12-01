import { exists, mapValues } from '../../runtime.ts';
import {
  ListImportsItemFilters,
  ListImportsItemFiltersFromJSON,
  ListImportsItemFiltersFromJSONTyped,
  ListImportsItemFiltersToJSON,
} from './ListImportsItemFilters.ts';

export interface ListImportsItem {
  id: string;
  createdAt: Date;
  userId: string;
  platform: string;
  status: string;
  lastError?: string | null;
  startedAt?: Date | null;
  finishedAt?: Date | null;
  filters?: ListImportsItemFilters | null;
  importMode: string;
  includeInactive: boolean;
  mergeIntoExistingListing: boolean;
  mergeIntoExistingInventory: boolean;
  totalCount: number;
  importedCount: number;
  skippedCount: number;
  errorCount: number;
  batchId?: string | null;
  listOnCrossly: boolean;
  crosslyListedAt?: Date | null;
}

export function ListImportsItemFromJSON(json: any): ListImportsItem {
  return ListImportsItemFromJSONTyped(json, false);
}

export function ListImportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListImportsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'platform': json['platform'],
    'status': json['status'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'finishedAt': !exists(json, 'finishedAt') ? undefined : (json['finishedAt'] === null ? null : new Date(json['finishedAt'])),
    'filters': !exists(json, 'filters') ? undefined : ListImportsItemFiltersFromJSON(json['filters']),
    'importMode': json['importMode'],
    'includeInactive': json['includeInactive'],
    'mergeIntoExistingListing': json['mergeIntoExistingListing'],
    'mergeIntoExistingInventory': json['mergeIntoExistingInventory'],
    'totalCount': json['totalCount'],
    'importedCount': json['importedCount'],
    'skippedCount': json['skippedCount'],
    'errorCount': json['errorCount'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'listOnCrossly': json['listOnCrossly'],
    'crosslyListedAt': !exists(json, 'crosslyListedAt') ? undefined : (json['crosslyListedAt'] === null ? null : new Date(json['crosslyListedAt'])),
  };
}

export function ListImportsItemToJSON(value?: ListImportsItem | null): any {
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
    'platform': value.platform,
    'status': value.status,
    'lastError': value.lastError,
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'finishedAt': value.finishedAt === undefined ? undefined : (value.finishedAt === null ? null : value.finishedAt.toISOString()),
    'filters': ListImportsItemFiltersToJSON(value.filters),
    'importMode': value.importMode,
    'includeInactive': value.includeInactive,
    'mergeIntoExistingListing': value.mergeIntoExistingListing,
    'mergeIntoExistingInventory': value.mergeIntoExistingInventory,
    'totalCount': value.totalCount,
    'importedCount': value.importedCount,
    'skippedCount': value.skippedCount,
    'errorCount': value.errorCount,
    'batchId': value.batchId,
    'listOnCrossly': value.listOnCrossly,
    'crosslyListedAt': value.crosslyListedAt === undefined ? undefined : (value.crosslyListedAt === null ? null : value.crosslyListedAt.toISOString()),
  };
}

