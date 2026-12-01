import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerBreakResponseDataDraw {
  entry: number;
  position: number;
}

export function GetBuyerBreakResponseDataDrawFromJSON(json: any): GetBuyerBreakResponseDataDraw {
  return GetBuyerBreakResponseDataDrawFromJSONTyped(json, false);
}

export function GetBuyerBreakResponseDataDrawFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBreakResponseDataDraw {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entry': json['entry'],
    'position': json['position'],
  };
}

export function GetBuyerBreakResponseDataDrawToJSON(value?: GetBuyerBreakResponseDataDraw | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entry': value.entry,
    'position': value.position,
  };
}

