import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleTierBulkRequestBreaks {
  minQuantity: number;
  discountBps: number;
}

export function CreateWholesaleTierBulkRequestBreaksFromJSON(json: any): CreateWholesaleTierBulkRequestBreaks {
  return CreateWholesaleTierBulkRequestBreaksFromJSONTyped(json, false);
}

export function CreateWholesaleTierBulkRequestBreaksFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkRequestBreaks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minQuantity': json['minQuantity'],
    'discountBps': json['discountBps'],
  };
}

export function CreateWholesaleTierBulkRequestBreaksToJSON(value?: CreateWholesaleTierBulkRequestBreaks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minQuantity': value.minQuantity,
    'discountBps': value.discountBps,
  };
}

