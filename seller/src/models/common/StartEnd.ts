import { exists, mapValues } from '../../runtime.ts';
export interface StartEnd {
  start: string;
  end: string;
}

export function StartEndFromJSON(json: any): StartEnd {
  return StartEndFromJSONTyped(json, false);
}

export function StartEndFromJSONTyped(json: any, ignoreDiscriminator: boolean): StartEnd {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'start': json['start'],
    'end': json['end'],
  };
}

export function StartEndToJSON(value?: StartEnd | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'start': value.start,
    'end': value.end,
  };
}

