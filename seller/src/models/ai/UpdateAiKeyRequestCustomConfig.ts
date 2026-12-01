import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAiKeyRequestCustomConfig {
  baseUrl: string;
  textModel: string;
  visionModel?: string | null;
  supportsVision?: boolean;
  supportsJsonMode?: boolean;
}

export function UpdateAiKeyRequestCustomConfigFromJSON(json: any): UpdateAiKeyRequestCustomConfig {
  return UpdateAiKeyRequestCustomConfigFromJSONTyped(json, false);
}

export function UpdateAiKeyRequestCustomConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiKeyRequestCustomConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'baseUrl': json['baseUrl'],
    'textModel': json['textModel'],
    'visionModel': !exists(json, 'visionModel') ? undefined : json['visionModel'],
    'supportsVision': !exists(json, 'supportsVision') ? undefined : json['supportsVision'],
    'supportsJsonMode': !exists(json, 'supportsJsonMode') ? undefined : json['supportsJsonMode'],
  };
}

export function UpdateAiKeyRequestCustomConfigToJSON(value?: UpdateAiKeyRequestCustomConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'baseUrl': value.baseUrl,
    'textModel': value.textModel,
    'visionModel': value.visionModel,
    'supportsVision': value.supportsVision,
    'supportsJsonMode': value.supportsJsonMode,
  };
}

