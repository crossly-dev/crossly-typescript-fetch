import { exists, mapValues } from '../../runtime.ts';
import {
  ListGameHuntsItemRules,
  ListGameHuntsItemRulesFromJSON,
  ListGameHuntsItemRulesFromJSONTyped,
  ListGameHuntsItemRulesToJSON,
} from './ListGameHuntsItemRules.ts';
import {
  ListGameHuntsItemStall,
  ListGameHuntsItemStallFromJSON,
  ListGameHuntsItemStallFromJSONTyped,
  ListGameHuntsItemStallToJSON,
} from './ListGameHuntsItemStall.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface ListGameHuntsItem {
  id: string;
  title: string;
  shop: NameSlug;
  stall?: ListGameHuntsItemStall | null;
  tokens: number;
  /**
   * "10% off" / "$5 off": what finishing it unlocks, never the code itself.
   */
  reward: string;
  endsAt: string;
  finishers: number;
  rules?: ListGameHuntsItemRules | null;
}

export function ListGameHuntsItemFromJSON(json: any): ListGameHuntsItem {
  return ListGameHuntsItemFromJSONTyped(json, false);
}

export function ListGameHuntsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'shop': NameSlugFromJSON(json['shop']),
    'stall': !exists(json, 'stall') ? undefined : ListGameHuntsItemStallFromJSON(json['stall']),
    'tokens': json['tokens'],
    'reward': json['reward'],
    'endsAt': json['endsAt'],
    'finishers': json['finishers'],
    'rules': !exists(json, 'rules') ? undefined : ListGameHuntsItemRulesFromJSON(json['rules']),
  };
}

export function ListGameHuntsItemToJSON(value?: ListGameHuntsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'shop': NameSlugToJSON(value.shop),
    'stall': ListGameHuntsItemStallToJSON(value.stall),
    'tokens': value.tokens,
    'reward': value.reward,
    'endsAt': value.endsAt,
    'finishers': value.finishers,
    'rules': ListGameHuntsItemRulesToJSON(value.rules),
  };
}

