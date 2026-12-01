import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRuleResetDefaultRequest {
  keys?: Array<string>;
}

export function CreateDetectedEventRuleResetDefaultRequestFromJSON(json: any): CreateDetectedEventRuleResetDefaultRequest {
  return CreateDetectedEventRuleResetDefaultRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleResetDefaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResetDefaultRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keys': !exists(json, 'keys') ? undefined : json['keys'],
  };
}

export function CreateDetectedEventRuleResetDefaultRequestToJSON(value?: CreateDetectedEventRuleResetDefaultRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keys': value.keys,
  };
}

