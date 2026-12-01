import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGradingItem {
  id: string;
  vaultItemId: string;
  submissionId: string;
  status: ListVaultMarketGradingItemStatusEnum;
  submissionStatus: string;
  graderSlug: string;
  tierSlug?: string | null;
  runId?: string | null;
  chargedCents: number;
  gradeKey?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  createdAt: string;
  closedAt?: string | null;
}

export enum ListVaultMarketGradingItemStatusEnum {
  Active = 'active',
  Graded = 'graded',
  Returned = 'returned'
}

export function ListVaultMarketGradingItemFromJSON(json: any): ListVaultMarketGradingItem {
  return ListVaultMarketGradingItemFromJSONTyped(json, false);
}

export function ListVaultMarketGradingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'vaultItemId': json['vaultItemId'],
    'submissionId': json['submissionId'],
    'status': json['status'],
    'submissionStatus': json['submissionStatus'],
    'graderSlug': json['graderSlug'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
    'chargedCents': json['chargedCents'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'createdAt': json['createdAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function ListVaultMarketGradingItemToJSON(value?: ListVaultMarketGradingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'vaultItemId': value.vaultItemId,
    'submissionId': value.submissionId,
    'status': value.status,
    'submissionStatus': value.submissionStatus,
    'graderSlug': value.graderSlug,
    'tierSlug': value.tierSlug,
    'runId': value.runId,
    'chargedCents': value.chargedCents,
    'gradeKey': value.gradeKey,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'createdAt': value.createdAt,
    'closedAt': value.closedAt,
  };
}

