import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketMmLpResponseKey,
  CreateVaultMarketMmLpResponseKeyFromJSON,
  CreateVaultMarketMmLpResponseKeyFromJSONTyped,
  CreateVaultMarketMmLpResponseKeyToJSON,
} from './CreateVaultMarketMmLpResponseKey.ts';
import {
  GetVaultMarketSupplyRoundUpResponseRoundUpEntries,
  GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSON,
  GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSONTyped,
  GetVaultMarketSupplyRoundUpResponseRoundUpEntriesToJSON,
} from './GetVaultMarketSupplyRoundUpResponseRoundUpEntries.ts';

export interface GetVaultMarketSupplyRoundUpResponseRoundUp {
  shareBps: number;
  bookKey: string;
  key?: CreateVaultMarketMmLpResponseKey | null;
  active: boolean;
  name?: string | null;
  variantLabel?: string | null;
  imageUrl?: string | null;
  budgetCents: number;
  armedRecurringBuyId?: string | null;
  stateNote?: string | null;
  countingPayoutsFrom: string;
  entries: Array<GetVaultMarketSupplyRoundUpResponseRoundUpEntries>;
}

export function GetVaultMarketSupplyRoundUpResponseRoundUpFromJSON(json: any): GetVaultMarketSupplyRoundUpResponseRoundUp {
  return GetVaultMarketSupplyRoundUpResponseRoundUpFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyRoundUpResponseRoundUpFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyRoundUpResponseRoundUp {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shareBps': json['shareBps'],
    'bookKey': json['bookKey'],
    'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
    'active': json['active'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'budgetCents': json['budgetCents'],
    'armedRecurringBuyId': !exists(json, 'armedRecurringBuyId') ? undefined : json['armedRecurringBuyId'],
    'stateNote': !exists(json, 'stateNote') ? undefined : json['stateNote'],
    'countingPayoutsFrom': json['countingPayoutsFrom'],
    'entries': ((json['entries'] as Array<any>).map(GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSON)),
  };
}

export function GetVaultMarketSupplyRoundUpResponseRoundUpToJSON(value?: GetVaultMarketSupplyRoundUpResponseRoundUp | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shareBps': value.shareBps,
    'bookKey': value.bookKey,
    'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
    'active': value.active,
    'name': value.name,
    'variantLabel': value.variantLabel,
    'imageUrl': value.imageUrl,
    'budgetCents': value.budgetCents,
    'armedRecurringBuyId': value.armedRecurringBuyId,
    'stateNote': value.stateNote,
    'countingPayoutsFrom': value.countingPayoutsFrom,
    'entries': ((value.entries as Array<any>).map(GetVaultMarketSupplyRoundUpResponseRoundUpEntriesToJSON)),
  };
}

