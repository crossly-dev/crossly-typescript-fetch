import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAiKeyRequestCustomConfig,
  UpdateAiKeyRequestCustomConfigFromJSON,
  UpdateAiKeyRequestCustomConfigFromJSONTyped,
  UpdateAiKeyRequestCustomConfigToJSON,
} from './UpdateAiKeyRequestCustomConfig.ts';

export interface UpdateAiKeyRequest {
  apiKey: string;
  provider?: UpdateAiKeyRequestProviderEnum;
  customConfig?: UpdateAiKeyRequestCustomConfig;
}

export enum UpdateAiKeyRequestProviderEnum {
  Custom = 'custom',
  Openai = 'openai',
  Anthropic = 'anthropic',
  Google = 'google',
  Groq = 'groq',
  Openrouter = 'openrouter',
  Xai = 'xai',
  Together = 'together'
}

export function UpdateAiKeyRequestFromJSON(json: any): UpdateAiKeyRequest {
  return UpdateAiKeyRequestFromJSONTyped(json, false);
}

export function UpdateAiKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiKeyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'apiKey': json['apiKey'],
    'provider': !exists(json, 'provider') ? undefined : json['provider'],
    'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
  };
}

export function UpdateAiKeyRequestToJSON(value?: UpdateAiKeyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'apiKey': value.apiKey,
    'provider': value.provider,
    'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
  };
}

