import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSetGoalResponseTarget,
  GetVaultMarketSetGoalResponseTargetFromJSON,
  GetVaultMarketSetGoalResponseTargetFromJSONTyped,
  GetVaultMarketSetGoalResponseTargetToJSON,
} from './GetVaultMarketSetGoalResponseTarget.ts';
import {
  ListVaultMarketSetGoalsItemBasket,
  ListVaultMarketSetGoalsItemBasketFromJSON,
  ListVaultMarketSetGoalsItemBasketFromJSONTyped,
  ListVaultMarketSetGoalsItemBasketToJSON,
} from './ListVaultMarketSetGoalsItemBasket.ts';

export interface ListVaultMarketSetGoalsItem {
  id: string;
  createdAt: string;
  status: ListVaultMarketSetGoalsItemStatusEnum;
  category: string;
  title: string;
  completedAt?: string | null;
  target: GetVaultMarketSetGoalResponseTarget;
  total: number;
  href: string;
  brandSlug: string;
  progress: string;
  held: number;
  modelSlug: string;
  basket?: ListVaultMarketSetGoalsItemBasket | null;
  complete: boolean;
  setFound: boolean;
  cardSetHref: string;
}

export enum ListVaultMarketSetGoalsItemStatusEnum {
  Active = 'active',
  Archived = 'archived',
  Complete = 'complete'
}

export function ListVaultMarketSetGoalsItemFromJSON(json: any): ListVaultMarketSetGoalsItem {
  return ListVaultMarketSetGoalsItemFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': json['createdAt'],
    'status': json['status'],
    'category': json['category'],
    'title': json['title'],
    'completedAt': !exists(json, 'completedAt') ? undefined : json['completedAt'],
    'target': GetVaultMarketSetGoalResponseTargetFromJSON(json['target']),
    'total': json['total'],
    'href': json['href'],
    'brandSlug': json['brandSlug'],
    'progress': json['progress'],
    'held': json['held'],
    'modelSlug': json['modelSlug'],
    'basket': !exists(json, 'basket') ? undefined : ListVaultMarketSetGoalsItemBasketFromJSON(json['basket']),
    'complete': json['complete'],
    'setFound': json['setFound'],
    'cardSetHref': json['cardSetHref'],
  };
}

export function ListVaultMarketSetGoalsItemToJSON(value?: ListVaultMarketSetGoalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': value.createdAt,
    'status': value.status,
    'category': value.category,
    'title': value.title,
    'completedAt': value.completedAt,
    'target': GetVaultMarketSetGoalResponseTargetToJSON(value.target),
    'total': value.total,
    'href': value.href,
    'brandSlug': value.brandSlug,
    'progress': value.progress,
    'held': value.held,
    'modelSlug': value.modelSlug,
    'basket': ListVaultMarketSetGoalsItemBasketToJSON(value.basket),
    'complete': value.complete,
    'setFound': value.setFound,
    'cardSetHref': value.cardSetHref,
  };
}

