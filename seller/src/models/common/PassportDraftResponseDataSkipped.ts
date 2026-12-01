import { exists, mapValues } from '../../runtime.ts';
export interface PassportDraftResponseDataSkipped {
  id: string;
  reason: string;
}

export function PassportDraftResponseDataSkippedFromJSON(json: any): PassportDraftResponseDataSkipped {
  return PassportDraftResponseDataSkippedFromJSONTyped(json, false);
}

export function PassportDraftResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportDraftResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'reason': json['reason'],
  };
}

export function PassportDraftResponseDataSkippedToJSON(value?: PassportDraftResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'reason': value.reason,
  };
}

