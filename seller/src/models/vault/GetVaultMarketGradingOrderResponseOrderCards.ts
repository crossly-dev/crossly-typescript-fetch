import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingOrderResponseOrderCards {
  id: string;
  source: GetVaultMarketGradingOrderResponseOrderCardsSourceEnum;
  title: string;
  imageUrl?: string | null;
  inventoryItemId?: string | null;
  declaredValueCents: number;
  notes?: string | null;
  addOns: Array<string>;
  status: GetVaultMarketGradingOrderResponseOrderCardsStatusEnum;
  statusLabel: string;
  grade?: { [key: string]: any; } | null;
  /**
   * The slab once back (front, back), then the intake photos taken at the vault.
   */
  images: Array<string>;
  reviewNote?: string | null;
  costs: { [key: string]: any; };
}

export enum GetVaultMarketGradingOrderResponseOrderCardsSourceEnum {
  Vault = 'vault',
  Inventory = 'inventory'
}/**
*/
export enum GetVaultMarketGradingOrderResponseOrderCardsStatusEnum {
  Refunded = 'refunded',
  Received = 'received',
  Released = 'released',
  Reserved = 'reserved',
  Charged = 'charged',
  ShippedToHub = 'shipped_to_hub',
  PrescreenFailed = 'prescreen_failed',
  AtGrader = 'at_grader',
  Graded = 'graded',
  Returning = 'returning',
  Returned = 'returned',
  Vaulted = 'vaulted'
}

export function GetVaultMarketGradingOrderResponseOrderCardsFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderCards {
  return GetVaultMarketGradingOrderResponseOrderCardsFromJSONTyped(json, false);
}

export function GetVaultMarketGradingOrderResponseOrderCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'source': json['source'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'declaredValueCents': json['declaredValueCents'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'addOns': json['addOns'],
    'status': json['status'],
    'statusLabel': json['statusLabel'],
    'grade': !exists(json, 'grade') ? undefined : json['grade'],
    'images': json['images'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'costs': json['costs'],
  };
}

export function GetVaultMarketGradingOrderResponseOrderCardsToJSON(value?: GetVaultMarketGradingOrderResponseOrderCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'source': value.source,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'inventoryItemId': value.inventoryItemId,
    'declaredValueCents': value.declaredValueCents,
    'notes': value.notes,
    'addOns': value.addOns,
    'status': value.status,
    'statusLabel': value.statusLabel,
    'grade': value.grade,
    'images': value.images,
    'reviewNote': value.reviewNote,
    'costs': value.costs,
  };
}

