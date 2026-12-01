import { exists, mapValues } from '../../runtime.ts';
export interface GetPatternResponse {
  patterns: Array<string>;
}

export function GetPatternResponseFromJSON(json: any): GetPatternResponse {
  return GetPatternResponseFromJSONTyped(json, false);
}

export function GetPatternResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPatternResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'patterns': json['patterns'],
  };
}

export function GetPatternResponseToJSON(value?: GetPatternResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'patterns': value.patterns,
  };
}

