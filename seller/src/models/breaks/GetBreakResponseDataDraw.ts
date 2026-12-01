import { exists, mapValues } from '../../runtime.ts';
export interface GetBreakResponseDataDraw {
  entry: number;
  position: number;
}

export function GetBreakResponseDataDrawFromJSON(json: any): GetBreakResponseDataDraw {
  return GetBreakResponseDataDrawFromJSONTyped(json, false);
}

export function GetBreakResponseDataDrawFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataDraw {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entry': json['entry'],
    'position': json['position'],
  };
}

export function GetBreakResponseDataDrawToJSON(value?: GetBreakResponseDataDraw | null): any {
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

