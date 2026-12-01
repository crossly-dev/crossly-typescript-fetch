import { exists, mapValues } from '../../runtime.ts';
/**
 * Attributes the device is confident about.
 */
export interface CreateBuyerLockonObserveRequestAttributes {
  brand?: string;
  model?: string;
  size?: string;
  colour?: string;
  tokens?: Array<string>;
}

export function CreateBuyerLockonObserveRequestAttributesFromJSON(json: any): CreateBuyerLockonObserveRequestAttributes {
  return CreateBuyerLockonObserveRequestAttributesFromJSONTyped(json, false);
}

export function CreateBuyerLockonObserveRequestAttributesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonObserveRequestAttributes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'colour': !exists(json, 'colour') ? undefined : json['colour'],
    'tokens': !exists(json, 'tokens') ? undefined : json['tokens'],
  };
}

export function CreateBuyerLockonObserveRequestAttributesToJSON(value?: CreateBuyerLockonObserveRequestAttributes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brand': value.brand,
    'model': value.model,
    'size': value.size,
    'colour': value.colour,
    'tokens': value.tokens,
  };
}

