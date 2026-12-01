import { exists, mapValues } from '../../runtime.ts';
export interface MinMax {
  min: number;
  max: number;
}

export function MinMaxFromJSON(json: any): MinMax {
  return MinMaxFromJSONTyped(json, false);
}

export function MinMaxFromJSONTyped(json: any, ignoreDiscriminator: boolean): MinMax {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'min': json['min'],
    'max': json['max'],
  };
}

export function MinMaxToJSON(value?: MinMax | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'min': value.min,
    'max': value.max,
  };
}

