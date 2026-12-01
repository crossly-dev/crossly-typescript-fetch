import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSON,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSONTyped,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryToJSON,
} from './CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory.ts';
import {
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSON,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSONTyped,
  CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsToJSON,
} from './CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants.ts';

export interface CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuy {
  shareBps: number;
  active: boolean;
  paused: boolean;
  pausedAt?: string | null;
  budgetCents: number;
  stateNote?: string | null;
  countingPayoutsFrom: string;
  wants: Array<CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWants>;
  history: Array<CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory>;
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuy {
  return CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyFromJSONTyped(json, false);
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareBps': json['shareBps'],
    'active': json['active'],
    'paused': json['paused'],
    'pausedAt': !exists(json, 'pausedAt') ? undefined : json['pausedAt'],
    'budgetCents': json['budgetCents'],
    'stateNote': !exists(json, 'stateNote') ? undefined : json['stateNote'],
    'countingPayoutsFrom': json['countingPayoutsFrom'],
    'wants': ((json['wants'] as Array<any>).map(CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsFromJSON)),
    'history': ((json['history'] as Array<any>).map(CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSON)),
  };
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyToJSON(value?: CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareBps': value.shareBps,
    'active': value.active,
    'paused': value.paused,
    'pausedAt': value.pausedAt,
    'budgetCents': value.budgetCents,
    'stateNote': value.stateNote,
    'countingPayoutsFrom': value.countingPayoutsFrom,
    'wants': ((value.wants as Array<any>).map(CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyWantsToJSON)),
    'history': ((value.history as Array<any>).map(CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryToJSON)),
  };
}

