import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketHoldingsItemActions,
  ListVaultMarketHoldingsItemActionsFromJSON,
  ListVaultMarketHoldingsItemActionsFromJSONTyped,
  ListVaultMarketHoldingsItemActionsToJSON,
} from './ListVaultMarketHoldingsItemActions.ts';
import {
  ListVaultMarketHoldingsItemDeposit,
  ListVaultMarketHoldingsItemDepositFromJSON,
  ListVaultMarketHoldingsItemDepositFromJSONTyped,
  ListVaultMarketHoldingsItemDepositToJSON,
} from './ListVaultMarketHoldingsItemDeposit.ts';

export interface ListVaultMarketHoldingsItem {
  id: string;
  status: string;
  /**
   * What is really going on (lent, pledged, in_grading…), else the status.
   */
  situation: string;
  past: boolean;
  source: string;
  name?: string | null;
  imageUrl?: string | null;
  variantLabel?: string | null;
  condition: string;
  gradeKey?: string | null;
  bookKey?: string | null;
  location?: string | null;
  valueCents?: number | null;
  valueSource: ListVaultMarketHoldingsItemValueSourceEnum;
  markCents?: number | null;
  lastSaleCents?: number | null;
  declaredValueCents?: number | null;
  insuredValueCents?: number | null;
  storageAccruedCents: number;
  askPriceCents?: number | null;
  earlyWithdrawFeeCents: number;
  withdrawSpeed?: string | null;
  withdrawTracking?: string | null;
  receivedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  deposit?: ListVaultMarketHoldingsItemDeposit | null;
  /**
   * The seller's inventory item for this unit (p5-13: a holding opens its item page): the one it was sent in from,
   * else the one it got when it was bought on the book (migration 1496). 1496 backfilled older units.
   */
  inventoryItemId?: string | null;
  actions: ListVaultMarketHoldingsItemActions;
}

export enum ListVaultMarketHoldingsItemValueSourceEnum {
  None = 'none',
  LastSale = 'last_sale',
  Mark = 'mark',
  Declared = 'declared'
}

export function ListVaultMarketHoldingsItemFromJSON(json: any): ListVaultMarketHoldingsItem {
  return ListVaultMarketHoldingsItemFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'situation': json['situation'],
    'past': json['past'],
    'source': json['source'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'valueSource': json['valueSource'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'insuredValueCents': !exists(json, 'insuredValueCents') ? undefined : json['insuredValueCents'],
    'storageAccruedCents': json['storageAccruedCents'],
    'askPriceCents': !exists(json, 'askPriceCents') ? undefined : json['askPriceCents'],
    'earlyWithdrawFeeCents': json['earlyWithdrawFeeCents'],
    'withdrawSpeed': !exists(json, 'withdrawSpeed') ? undefined : json['withdrawSpeed'],
    'withdrawTracking': !exists(json, 'withdrawTracking') ? undefined : json['withdrawTracking'],
    'receivedAt': !exists(json, 'receivedAt') ? undefined : json['receivedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'deposit': !exists(json, 'deposit') ? undefined : ListVaultMarketHoldingsItemDepositFromJSON(json['deposit']),
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'actions': ListVaultMarketHoldingsItemActionsFromJSON(json['actions']),
  };
}

export function ListVaultMarketHoldingsItemToJSON(value?: ListVaultMarketHoldingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'situation': value.situation,
    'past': value.past,
    'source': value.source,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'variantLabel': value.variantLabel,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'bookKey': value.bookKey,
    'location': value.location,
    'valueCents': value.valueCents,
    'valueSource': value.valueSource,
    'markCents': value.markCents,
    'lastSaleCents': value.lastSaleCents,
    'declaredValueCents': value.declaredValueCents,
    'insuredValueCents': value.insuredValueCents,
    'storageAccruedCents': value.storageAccruedCents,
    'askPriceCents': value.askPriceCents,
    'earlyWithdrawFeeCents': value.earlyWithdrawFeeCents,
    'withdrawSpeed': value.withdrawSpeed,
    'withdrawTracking': value.withdrawTracking,
    'receivedAt': value.receivedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'deposit': ListVaultMarketHoldingsItemDepositToJSON(value.deposit),
    'inventoryItemId': value.inventoryItemId,
    'actions': ListVaultMarketHoldingsItemActionsToJSON(value.actions),
  };
}

