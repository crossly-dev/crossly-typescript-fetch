import { exists, mapValues } from '../../runtime.ts';
export interface GetAiStatusResponseOneOfCapabilities {
  vision: boolean;
  jsonMode: boolean;
}

export function GetAiStatusResponseOneOfCapabilitiesFromJSON(json: any): GetAiStatusResponseOneOfCapabilities {
  return GetAiStatusResponseOneOfCapabilitiesFromJSONTyped(json, false);
}

export function GetAiStatusResponseOneOfCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiStatusResponseOneOfCapabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vision': json['vision'],
    'jsonMode': json['jsonMode'],
  };
}

export function GetAiStatusResponseOneOfCapabilitiesToJSON(value?: GetAiStatusResponseOneOfCapabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vision': value.vision,
    'jsonMode': value.jsonMode,
  };
}

