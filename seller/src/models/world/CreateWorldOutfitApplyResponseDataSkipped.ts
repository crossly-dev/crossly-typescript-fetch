import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldOutfitApplyResponseDataSkipped {
  label: string;
  reason: string;
}

export function CreateWorldOutfitApplyResponseDataSkippedFromJSON(json: any): CreateWorldOutfitApplyResponseDataSkipped {
  return CreateWorldOutfitApplyResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateWorldOutfitApplyResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitApplyResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'reason': json['reason'],
  };
}

export function CreateWorldOutfitApplyResponseDataSkippedToJSON(value?: CreateWorldOutfitApplyResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'reason': value.reason,
  };
}

