import { exists, mapValues } from '../../runtime.ts';
export interface ReasonRequest {
  reason: string;
}

export function ReasonRequestFromJSON(json: any): ReasonRequest {
  return ReasonRequestFromJSONTyped(json, false);
}

export function ReasonRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): ReasonRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
  };
}

export function ReasonRequestToJSON(value?: ReasonRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

