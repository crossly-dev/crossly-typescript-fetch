import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareAutoInvestRunsItem {
  id: string;
  kind: ListVaultMarketShareAutoInvestRunsItemKindEnum;
  budgetCents: number;
  spentCents: number;
  carryOutCents: number;
  status: string;
  lines: Array<any>;
  note?: string | null;
  at: string;
}

export enum ListVaultMarketShareAutoInvestRunsItemKindEnum {
  Buy = 'buy',
  Rebalance = 'rebalance'
}

export function ListVaultMarketShareAutoInvestRunsItemFromJSON(json: any): ListVaultMarketShareAutoInvestRunsItem {
  return ListVaultMarketShareAutoInvestRunsItemFromJSONTyped(json, false);
}

export function ListVaultMarketShareAutoInvestRunsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareAutoInvestRunsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'budgetCents': json['budgetCents'],
    'spentCents': json['spentCents'],
    'carryOutCents': json['carryOutCents'],
    'status': json['status'],
    'lines': json['lines'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'at': json['at'],
  };
}

export function ListVaultMarketShareAutoInvestRunsItemToJSON(value?: ListVaultMarketShareAutoInvestRunsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'budgetCents': value.budgetCents,
    'spentCents': value.spentCents,
    'carryOutCents': value.carryOutCents,
    'status': value.status,
    'lines': value.lines,
    'note': value.note,
    'at': value.at,
  };
}

