import { exists, mapValues } from '../../runtime.ts';
export interface LowCentsHighCents {
  lowCents: number;
  highCents: number;
}

export function LowCentsHighCentsFromJSON(json: any): LowCentsHighCents {
  return LowCentsHighCentsFromJSONTyped(json, false);
}

export function LowCentsHighCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): LowCentsHighCents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lowCents': json['lowCents'],
    'highCents': json['highCents'],
  };
}

export function LowCentsHighCentsToJSON(value?: LowCentsHighCents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lowCents': value.lowCents,
    'highCents': value.highCents,
  };
}

