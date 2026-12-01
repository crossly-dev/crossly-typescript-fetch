import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketProductResponseDataMetal,
  GetMarketProductResponseDataMetalFromJSON,
  GetMarketProductResponseDataMetalFromJSONTyped,
  GetMarketProductResponseDataMetalToJSON,
} from './GetMarketProductResponseDataMetal.ts';
import {
  GetMarketProductResponseDataProduct,
  GetMarketProductResponseDataProductFromJSON,
  GetMarketProductResponseDataProductFromJSONTyped,
  GetMarketProductResponseDataProductToJSON,
} from './GetMarketProductResponseDataProduct.ts';
import {
  GetMarketProductResponseDataVariants,
  GetMarketProductResponseDataVariantsFromJSON,
  GetMarketProductResponseDataVariantsFromJSONTyped,
  GetMarketProductResponseDataVariantsToJSON,
} from './GetMarketProductResponseDataVariants.ts';

export interface GetMarketProductResponseData {
  product: GetMarketProductResponseDataProduct;
  variants: Array<GetMarketProductResponseDataVariants>;
  metal?: GetMarketProductResponseDataMetal | null;
}

export function GetMarketProductResponseDataFromJSON(json: any): GetMarketProductResponseData {
  return GetMarketProductResponseDataFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'product': GetMarketProductResponseDataProductFromJSON(json['product']),
    'variants': ((json['variants'] as Array<any>).map(GetMarketProductResponseDataVariantsFromJSON)),
    'metal': !exists(json, 'metal') ? undefined : GetMarketProductResponseDataMetalFromJSON(json['metal']),
  };
}

export function GetMarketProductResponseDataToJSON(value?: GetMarketProductResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'product': GetMarketProductResponseDataProductToJSON(value.product),
    'variants': ((value.variants as Array<any>).map(GetMarketProductResponseDataVariantsToJSON)),
    'metal': GetMarketProductResponseDataMetalToJSON(value.metal),
  };
}

