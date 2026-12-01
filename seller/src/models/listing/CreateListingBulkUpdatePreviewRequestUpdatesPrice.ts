import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewRequestUpdatesPrice {
  action: CreateListingBulkUpdatePreviewRequestUpdatesPriceActionEnum;
  value: number;
  rounding?: CreateListingBulkUpdatePreviewRequestUpdatesPriceRoundingEnum;
}

export enum CreateListingBulkUpdatePreviewRequestUpdatesPriceActionEnum {
  Set = 'set',
  DropPercent = 'drop_percent',
  DropAmount = 'drop_amount',
  RaisePercent = 'raise_percent',
  RaiseAmount = 'raise_amount'
}/**
*/
export enum CreateListingBulkUpdatePreviewRequestUpdatesPriceRoundingEnum {
  None = 'none',
  Up = 'up',
  Down = 'down'
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPriceFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPrice {
  return CreateListingBulkUpdatePreviewRequestUpdatesPriceFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPrice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'value': json['value'],
    'rounding': !exists(json, 'rounding') ? undefined : json['rounding'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPriceToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPrice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'value': value.value,
    'rounding': value.rounding,
  };
}

