import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRuleCopyResponseDataSkipped {
  storefrontId: string;
  reason: string;
}

export function CreateDetectedEventRuleCopyResponseDataSkippedFromJSON(json: any): CreateDetectedEventRuleCopyResponseDataSkipped {
  return CreateDetectedEventRuleCopyResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleCopyResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'reason': json['reason'],
  };
}

export function CreateDetectedEventRuleCopyResponseDataSkippedToJSON(value?: CreateDetectedEventRuleCopyResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'reason': value.reason,
  };
}

