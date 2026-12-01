import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPaperMissionsItem {
  key: ListVaultMarketPaperMissionsItemKeyEnum;
  order: number;
  title: string;
  goal: string;
  how: string;
  target: number;
  count: number;
  done: boolean;
  doneAt?: string | null;
  action: ListVaultMarketPaperMissionsItemActionEnum;
  learn?: ListVaultMarketPaperMissionsItemLearnEnum;
}

export enum ListVaultMarketPaperMissionsItemKeyEnum {
  RoundTrip = 'round_trip',
  FirstFill = 'first_fill',
  ReadMark = 'read_mark',
  BidBelow = 'bid_below',
  MakerFill = 'maker_fill',
  InstantExit = 'instant_exit',
  PriceWatch = 'price_watch',
  MiniSet = 'mini_set',
  ShareFirst = 'share_first',
  ShareQueue = 'share_queue',
  OptionFirst = 'option_first',
  OptionExpiry = 'option_expiry'
}/**
*/
export enum ListVaultMarketPaperMissionsItemActionEnum {
  Market = 'market',
  Paper = 'paper',
  Assistant = 'assistant',
  Sets = 'sets',
  MarkCheck = 'mark_check'
}/**
*/
export enum ListVaultMarketPaperMissionsItemLearnEnum {
  InstantExit = 'instant-exit',
  Marks = 'marks',
  VaultShares = 'vault-shares'
}

export function ListVaultMarketPaperMissionsItemFromJSON(json: any): ListVaultMarketPaperMissionsItem {
  return ListVaultMarketPaperMissionsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPaperMissionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperMissionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'order': json['order'],
    'title': json['title'],
    'goal': json['goal'],
    'how': json['how'],
    'target': json['target'],
    'count': json['count'],
    'done': json['done'],
    'doneAt': !exists(json, 'doneAt') ? undefined : json['doneAt'],
    'action': json['action'],
    'learn': !exists(json, 'learn') ? undefined : json['learn'],
  };
}

export function ListVaultMarketPaperMissionsItemToJSON(value?: ListVaultMarketPaperMissionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'order': value.order,
    'title': value.title,
    'goal': value.goal,
    'how': value.how,
    'target': value.target,
    'count': value.count,
    'done': value.done,
    'doneAt': value.doneAt,
    'action': value.action,
    'learn': value.learn,
  };
}

