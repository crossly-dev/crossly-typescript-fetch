import { exists, mapValues } from '../../runtime.ts';
export interface FromTo {
  from: string;
  to: string;
}

export function FromToFromJSON(json: any): FromTo {
  return FromToFromJSONTyped(json, false);
}

export function FromToFromJSONTyped(json: any, ignoreDiscriminator: boolean): FromTo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
  };
}

export function FromToToJSON(value?: FromTo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
  };
}

