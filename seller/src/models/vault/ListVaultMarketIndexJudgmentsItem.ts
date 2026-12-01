import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexJudgmentsItem {
  at: string;
  id: string;
  action: ListVaultMarketIndexJudgmentsItemActionEnum;
  slug?: string | null;
  target?: string | null;
  reason: string;
  detail: { [key: string]: any; };
}

export enum ListVaultMarketIndexJudgmentsItemActionEnum {
  Method = 'method',
  Resume = 'resume',
  Halt = 'halt',
  ExcludeKey = 'exclude_key',
  VoidTrade = 'void_trade',
  Restate = 'restate',
  Retire = 'retire'
}

export function ListVaultMarketIndexJudgmentsItemFromJSON(json: any): ListVaultMarketIndexJudgmentsItem {
  return ListVaultMarketIndexJudgmentsItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexJudgmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexJudgmentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'id': json['id'],
    'action': json['action'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'target': !exists(json, 'target') ? undefined : json['target'],
    'reason': json['reason'],
    'detail': json['detail'],
  };
}

export function ListVaultMarketIndexJudgmentsItemToJSON(value?: ListVaultMarketIndexJudgmentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'id': value.id,
    'action': value.action,
    'slug': value.slug,
    'target': value.target,
    'reason': value.reason,
    'detail': value.detail,
  };
}

