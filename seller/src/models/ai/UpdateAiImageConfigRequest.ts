import { exists, mapValues } from '../../runtime.ts';
export interface UpdateAiImageConfigRequest {
  /**
   * null = automatic (main provider if image-capable, else the first image provider with a key).
   */
  provider: UpdateAiImageConfigRequestProviderEnum;
  /**
   * null = the provider's default image model.
   */
  model?: string | null;
}

export enum UpdateAiImageConfigRequestProviderEnum {
  Openai = 'openai',
  Google = 'google',
  Xai = 'xai',
  Together = 'together'
}

export function UpdateAiImageConfigRequestFromJSON(json: any): UpdateAiImageConfigRequest {
  return UpdateAiImageConfigRequestFromJSONTyped(json, false);
}

export function UpdateAiImageConfigRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiImageConfigRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function UpdateAiImageConfigRequestToJSON(value?: UpdateAiImageConfigRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'model': value.model,
  };
}

