import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventSimulateResponseDataResolutionShadowed {
  ruleId: string;
  by: string;
}

export function CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON(json: any): CreateDetectedEventSimulateResponseDataResolutionShadowed {
  return CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataResolutionShadowed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': json['ruleId'],
    'by': json['by'],
  };
}

export function CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON(value?: CreateDetectedEventSimulateResponseDataResolutionShadowed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'by': value.by,
  };
}

