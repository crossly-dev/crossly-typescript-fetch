import { exists, mapValues } from '../../runtime.ts';
export interface OpenClose {
  open: string;
  close: string;
}

export function OpenCloseFromJSON(json: any): OpenClose {
  return OpenCloseFromJSONTyped(json, false);
}

export function OpenCloseFromJSONTyped(json: any, ignoreDiscriminator: boolean): OpenClose {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'close': json['close'],
  };
}

export function OpenCloseToJSON(value?: OpenClose | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'close': value.close,
  };
}

