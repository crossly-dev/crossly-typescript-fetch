import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceMemoryMapResponseData {
  key: string;
  version: number;
  expiresAt: string;
}

export function UpdateWorldExperienceMemoryMapResponseDataFromJSON(json: any): UpdateWorldExperienceMemoryMapResponseData {
  return UpdateWorldExperienceMemoryMapResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldExperienceMemoryMapResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceMemoryMapResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'version': json['version'],
    'expiresAt': json['expiresAt'],
  };
}

export function UpdateWorldExperienceMemoryMapResponseDataToJSON(value?: UpdateWorldExperienceMemoryMapResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'version': value.version,
    'expiresAt': value.expiresAt,
  };
}

