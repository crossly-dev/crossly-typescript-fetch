import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryAdjustRequest {
  reason: CreateInventoryAdjustRequestReasonEnum;
  /**
   * A signed change to Available. Send this or setTo.
   */
  delta?: number;
  /**
   * The Available count to end at.
   */
  setTo?: number;
  note?: string | null;
  /**
   * Identified units to mark written off (damaged, lost, written_off).
   */
  unitIds?: Array<string>;
  /**
   * Push the new count to the marketplaces. Default true.
   */
  syncMarketplaces?: boolean;
}

export enum CreateInventoryAdjustRequestReasonEnum {
  Lost = 'lost',
  Received = 'received',
  Found = 'found',
  Returned = 'returned',
  Recount = 'recount',
  Damaged = 'damaged',
  WrittenOff = 'written_off',
  Transfer = 'transfer',
  Correction = 'correction'
}

export function CreateInventoryAdjustRequestFromJSON(json: any): CreateInventoryAdjustRequest {
  return CreateInventoryAdjustRequestFromJSONTyped(json, false);
}

export function CreateInventoryAdjustRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'delta': !exists(json, 'delta') ? undefined : json['delta'],
    'setTo': !exists(json, 'setTo') ? undefined : json['setTo'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'unitIds': !exists(json, 'unitIds') ? undefined : json['unitIds'],
    'syncMarketplaces': !exists(json, 'syncMarketplaces') ? undefined : json['syncMarketplaces'],
  };
}

export function CreateInventoryAdjustRequestToJSON(value?: CreateInventoryAdjustRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'delta': value.delta,
    'setTo': value.setTo,
    'note': value.note,
    'unitIds': value.unitIds,
    'syncMarketplaces': value.syncMarketplaces,
  };
}

