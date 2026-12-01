import { exists, mapValues } from '../../runtime.ts';
export interface UpdateChannelInventoryRequest {
  quantityCap?: number | null;
  quantityBuffer?: number;
  syncQuantity?: boolean;
  outOfStockAction?: UpdateChannelInventoryRequestOutOfStockActionEnum;
  excludedListingIds?: Array<string>;
  excludedCategories?: Array<string>;
  excludedSetIds?: Array<string>;
  /**
   * "Republish automatically when stock returns" for this account.
   */
  autoRepublish?: boolean;
  /**
   * "Push stock changes" for a manual stock edit on this account; null = follow the store default.
   */
  stockPush?: UpdateChannelInventoryRequestStockPushEnum;
}

export enum UpdateChannelInventoryRequestOutOfStockActionEnum {
  delete = 'delete',
  endOption = 'end',
  zero = 'zero'
}/**
*/
export enum UpdateChannelInventoryRequestStockPushEnum {
  Always = 'always',
  Never = 'never',
  Ask = 'ask'
}

export function UpdateChannelInventoryRequestFromJSON(json: any): UpdateChannelInventoryRequest {
  return UpdateChannelInventoryRequestFromJSONTyped(json, false);
}

export function UpdateChannelInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelInventoryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quantityCap': !exists(json, 'quantityCap') ? undefined : json['quantityCap'],
    'quantityBuffer': !exists(json, 'quantityBuffer') ? undefined : json['quantityBuffer'],
    'syncQuantity': !exists(json, 'syncQuantity') ? undefined : json['syncQuantity'],
    'outOfStockAction': !exists(json, 'outOfStockAction') ? undefined : json['outOfStockAction'],
    'excludedListingIds': !exists(json, 'excludedListingIds') ? undefined : json['excludedListingIds'],
    'excludedCategories': !exists(json, 'excludedCategories') ? undefined : json['excludedCategories'],
    'excludedSetIds': !exists(json, 'excludedSetIds') ? undefined : json['excludedSetIds'],
    'autoRepublish': !exists(json, 'autoRepublish') ? undefined : json['autoRepublish'],
    'stockPush': !exists(json, 'stockPush') ? undefined : json['stockPush'],
  };
}

export function UpdateChannelInventoryRequestToJSON(value?: UpdateChannelInventoryRequest | null): any {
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
    'excludedListingIds': value.excludedListingIds,
    'excludedCategories': value.excludedCategories,
    'excludedSetIds': value.excludedSetIds,
    'autoRepublish': value.autoRepublish,
    'stockPush': value.stockPush,
  };
}

