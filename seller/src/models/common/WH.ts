import { exists, mapValues } from '../../runtime.ts';
export interface WH {
  w: number;
  h: number;
}

export function WHFromJSON(json: any): WH {
  return WHFromJSONTyped(json, false);
}

export function WHFromJSONTyped(json: any, ignoreDiscriminator: boolean): WH {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'w': json['w'],
    'h': json['h'],
  };
}

export function WHToJSON(value?: WH | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'w': value.w,
    'h': value.h,
  };
}

