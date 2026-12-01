import { exists, mapValues } from '../../runtime.ts';
export interface ListChannelAccountsItemPolicy {
  /**
   * Show at most this many on the channel. null = no cap.
   */
  quantityCap?: number | null;
  /**
   * Units held back from this channel. 0 = none.
   */
  quantityBuffer: number;
  /**
   * false = never push a count to this channel (the out-of-stock action still runs).
   */
  syncQuantity: boolean;
  outOfStockAction: ListChannelAccountsItemPolicyOutOfStockActionEnum;
}

export enum ListChannelAccountsItemPolicyOutOfStockActionEnum {
  delete = 'delete',
  endOption = 'end',
  zero = 'zero'
}

export function ListChannelAccountsItemPolicyFromJSON(json: any): ListChannelAccountsItemPolicy {
  return ListChannelAccountsItemPolicyFromJSONTyped(json, false);
}

export function ListChannelAccountsItemPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemPolicy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quantityCap': !exists(json, 'quantityCap') ? undefined : json['quantityCap'],
    'quantityBuffer': json['quantityBuffer'],
    'syncQuantity': json['syncQuantity'],
    'outOfStockAction': json['outOfStockAction'],
  };
}

export function ListChannelAccountsItemPolicyToJSON(value?: ListChannelAccountsItemPolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quantityCap': value.quantityCap,
    'quantityBuffer': value.quantityBuffer,
    'syncQuantity': value.syncQuantity,
    'outOfStockAction': value.outOfStockAction,
  };
}

