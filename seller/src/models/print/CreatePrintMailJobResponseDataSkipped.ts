import { exists, mapValues } from '../../runtime.ts';
export interface CreatePrintMailJobResponseDataSkipped {
  handle: string;
  reason: string;
}

export function CreatePrintMailJobResponseDataSkippedFromJSON(json: any): CreatePrintMailJobResponseDataSkipped {
  return CreatePrintMailJobResponseDataSkippedFromJSONTyped(json, false);
}

export function CreatePrintMailJobResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'reason': json['reason'],
  };
}

export function CreatePrintMailJobResponseDataSkippedToJSON(value?: CreatePrintMailJobResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'reason': value.reason,
  };
}

