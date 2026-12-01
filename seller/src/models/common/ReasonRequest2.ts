import { exists, mapValues } from '../../runtime.ts';
export interface ReasonRequest2 {
  reason?: string;
}

export function ReasonRequest2FromJSON(json: any): ReasonRequest2 {
  return ReasonRequest2FromJSONTyped(json, false);
}

export function ReasonRequest2FromJSONTyped(json: any, ignoreDiscriminator: boolean): ReasonRequest2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ReasonRequest2ToJSON(value?: ReasonRequest2 | null): any {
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

