import { exists, mapValues } from '../../runtime.ts';
export interface GetAiProviderResponseProviders {
  id: string;
  label: string;
  supportsVision: boolean;
  supportsJsonMode: boolean;
  defaultTextModel: string;
  defaultVisionModel?: string | null;
  supportsImage: boolean;
  defaultImageModel?: string | null;
}

export function GetAiProviderResponseProvidersFromJSON(json: any): GetAiProviderResponseProviders {
  return GetAiProviderResponseProvidersFromJSONTyped(json, false);
}

export function GetAiProviderResponseProvidersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiProviderResponseProviders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'supportsVision': json['supportsVision'],
    'supportsJsonMode': json['supportsJsonMode'],
    'defaultTextModel': json['defaultTextModel'],
    'defaultVisionModel': !exists(json, 'defaultVisionModel') ? undefined : json['defaultVisionModel'],
    'supportsImage': json['supportsImage'],
    'defaultImageModel': !exists(json, 'defaultImageModel') ? undefined : json['defaultImageModel'],
  };
}

export function GetAiProviderResponseProvidersToJSON(value?: GetAiProviderResponseProviders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'supportsVision': value.supportsVision,
    'supportsJsonMode': value.supportsJsonMode,
    'defaultTextModel': value.defaultTextModel,
    'defaultVisionModel': value.defaultVisionModel,
    'supportsImage': value.supportsImage,
    'defaultImageModel': value.defaultImageModel,
  };
}

