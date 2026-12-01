import { exists, mapValues } from '../../runtime.ts';
/**
 * On a call-mode key (tier B / C, or an A key mid-call) the opening order
 * rests for the next call and can only fill at its uncross: which call, and
 * a plain-words note for the position view. Null on a continuous key.
 */
export interface CreateVaultMarketLongResponseWaitsForCall {
  kind: CreateVaultMarketLongResponseWaitsForCallKindEnum;
  /**
   * The call's published close (the real one is up to a few seconds either side).
   */
  closesAt: string;
  note: string;
}

export enum CreateVaultMarketLongResponseWaitsForCallKindEnum {
  Daily = 'daily',
  Open = 'open',
  BuyIn = 'buy_in',
  SellOff = 'sell_off',
  Reopen = 'reopen',
  Periodic = 'periodic'
}

export function CreateVaultMarketLongResponseWaitsForCallFromJSON(json: any): CreateVaultMarketLongResponseWaitsForCall {
  return CreateVaultMarketLongResponseWaitsForCallFromJSONTyped(json, false);
}

export function CreateVaultMarketLongResponseWaitsForCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLongResponseWaitsForCall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'closesAt': json['closesAt'],
    'note': json['note'],
  };
}

export function CreateVaultMarketLongResponseWaitsForCallToJSON(value?: CreateVaultMarketLongResponseWaitsForCall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'closesAt': value.closesAt,
    'note': value.note,
  };
}

