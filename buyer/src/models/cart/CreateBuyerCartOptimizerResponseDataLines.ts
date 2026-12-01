import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCartOptimizerResponseDataLinesLine,
  CreateBuyerCartOptimizerResponseDataLinesLineFromJSON,
  CreateBuyerCartOptimizerResponseDataLinesLineFromJSONTyped,
  CreateBuyerCartOptimizerResponseDataLinesLineToJSON,
} from './CreateBuyerCartOptimizerResponseDataLinesLine.ts';
import {
  CreateBuyerCartOptimizerResponseDataLinesPick,
  CreateBuyerCartOptimizerResponseDataLinesPickFromJSON,
  CreateBuyerCartOptimizerResponseDataLinesPickFromJSONTyped,
  CreateBuyerCartOptimizerResponseDataLinesPickToJSON,
} from './CreateBuyerCartOptimizerResponseDataLinesPick.ts';

export interface CreateBuyerCartOptimizerResponseDataLines {
  line: CreateBuyerCartOptimizerResponseDataLinesLine;
  pick?: CreateBuyerCartOptimizerResponseDataLinesPick | null;
  alternatives: number;
}

export function CreateBuyerCartOptimizerResponseDataLinesFromJSON(json: any): CreateBuyerCartOptimizerResponseDataLines {
  return CreateBuyerCartOptimizerResponseDataLinesFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': CreateBuyerCartOptimizerResponseDataLinesLineFromJSON(json['line']),
    'pick': !exists(json, 'pick') ? undefined : CreateBuyerCartOptimizerResponseDataLinesPickFromJSON(json['pick']),
    'alternatives': json['alternatives'],
  };
}

export function CreateBuyerCartOptimizerResponseDataLinesToJSON(value?: CreateBuyerCartOptimizerResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': CreateBuyerCartOptimizerResponseDataLinesLineToJSON(value.line),
    'pick': CreateBuyerCartOptimizerResponseDataLinesPickToJSON(value.pick),
    'alternatives': value.alternatives,
  };
}

