import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceLocalizationRequest {
  locales: { [key: string]: any; };
}

export function UpdateWorldExperienceLocalizationRequestFromJSON(json: any): UpdateWorldExperienceLocalizationRequest {
  return UpdateWorldExperienceLocalizationRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceLocalizationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceLocalizationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'locales': json['locales'],
  };
}

export function UpdateWorldExperienceLocalizationRequestToJSON(value?: UpdateWorldExperienceLocalizationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'locales': value.locales,
  };
}

