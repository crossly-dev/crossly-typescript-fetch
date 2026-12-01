import { exists, mapValues } from '../../runtime.ts';
/**
 * Apply a saved Return / Shipping / Payment policy preset (`set`, its id), or `clear` one kind's pick.
 */
export interface CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
  set?: string;
  clear?: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdClearEnum;
}

export enum CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdClearEnum {
  Shipping = 'shipping',
  Return = 'return',
  Payment = 'payment'
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
  return CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': !exists(json, 'set') ? undefined : json['set'],
    'clear': !exists(json, 'clear') ? undefined : json['clear'],
  };
}

export function CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetIdToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPolicyPresetId | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'clear': value.clear,
  };
}

