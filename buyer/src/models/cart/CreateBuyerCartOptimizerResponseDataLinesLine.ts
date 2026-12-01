import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartOptimizerResponseDataLinesLine {
  query: string;
  quantity: number;
}

export function CreateBuyerCartOptimizerResponseDataLinesLineFromJSON(json: any): CreateBuyerCartOptimizerResponseDataLinesLine {
  return CreateBuyerCartOptimizerResponseDataLinesLineFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerResponseDataLinesLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseDataLinesLine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'query': json['query'],
    'quantity': json['quantity'],
  };
}

export function CreateBuyerCartOptimizerResponseDataLinesLineToJSON(value?: CreateBuyerCartOptimizerResponseDataLinesLine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'query': value.query,
    'quantity': value.quantity,
  };
}

