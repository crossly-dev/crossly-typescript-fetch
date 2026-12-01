import { exists, mapValues } from '../../runtime.ts';
export interface OpenClose2 {
  open: string;
  close: string;
}

export function OpenClose2FromJSON(json: any): OpenClose2 {
  return OpenClose2FromJSONTyped(json, false);
}

export function OpenClose2FromJSONTyped(json: any, ignoreDiscriminator: boolean): OpenClose2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'close': json['close'],
  };
}

export function OpenClose2ToJSON(value?: OpenClose2 | null): any {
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

