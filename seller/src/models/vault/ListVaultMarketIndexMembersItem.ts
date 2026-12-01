import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexMembersItem {
  bookKey: string;
  markCents?: number | null;
  prevCents?: number | null;
  shares?: number | null;
  weightBps: number;
  returnBps?: number | null;
  contributionBps: number;
  effectiveFrom?: string | null;
  effectiveTo?: string | null;
  gradeKey?: string | null;
  condition?: string | null;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
}

export function ListVaultMarketIndexMembersItemFromJSON(json: any): ListVaultMarketIndexMembersItem {
  return ListVaultMarketIndexMembersItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'prevCents': !exists(json, 'prevCents') ? undefined : json['prevCents'],
    'shares': !exists(json, 'shares') ? undefined : json['shares'],
    'weightBps': json['weightBps'],
    'returnBps': !exists(json, 'returnBps') ? undefined : json['returnBps'],
    'contributionBps': json['contributionBps'],
    'effectiveFrom': !exists(json, 'effectiveFrom') ? undefined : json['effectiveFrom'],
    'effectiveTo': !exists(json, 'effectiveTo') ? undefined : json['effectiveTo'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListVaultMarketIndexMembersItemToJSON(value?: ListVaultMarketIndexMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'prevCents': value.prevCents,
    'shares': value.shares,
    'weightBps': value.weightBps,
    'returnBps': value.returnBps,
    'contributionBps': value.contributionBps,
    'effectiveFrom': value.effectiveFrom,
    'effectiveTo': value.effectiveTo,
    'gradeKey': value.gradeKey,
    'condition': value.condition,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
  };
}

