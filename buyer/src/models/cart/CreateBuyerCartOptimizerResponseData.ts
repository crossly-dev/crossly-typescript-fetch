import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCartOptimizerResponseDataLines,
  CreateBuyerCartOptimizerResponseDataLinesFromJSON,
  CreateBuyerCartOptimizerResponseDataLinesFromJSONTyped,
  CreateBuyerCartOptimizerResponseDataLinesToJSON,
} from './CreateBuyerCartOptimizerResponseDataLines.ts';

export interface CreateBuyerCartOptimizerResponseData {
  lines: Array<CreateBuyerCartOptimizerResponseDataLines>;
  itemsCents: number;
  shippingCents: number;
  totalCents: number;
  sellers: number;
  unmatched: Array<string>;
}

export function CreateBuyerCartOptimizerResponseDataFromJSON(json: any): CreateBuyerCartOptimizerResponseData {
  return CreateBuyerCartOptimizerResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(CreateBuyerCartOptimizerResponseDataLinesFromJSON)),
    'itemsCents': json['itemsCents'],
    'shippingCents': json['shippingCents'],
    'totalCents': json['totalCents'],
    'sellers': json['sellers'],
    'unmatched': json['unmatched'],
  };
}

export function CreateBuyerCartOptimizerResponseDataToJSON(value?: CreateBuyerCartOptimizerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(CreateBuyerCartOptimizerResponseDataLinesToJSON)),
    'itemsCents': value.itemsCents,
    'shippingCents': value.shippingCents,
    'totalCents': value.totalCents,
    'sellers': value.sellers,
    'unmatched': value.unmatched,
  };
}

