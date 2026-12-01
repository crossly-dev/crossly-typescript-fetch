import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAiKeyRequestCustomConfig,
  UpdateAiKeyRequestCustomConfigFromJSON,
  UpdateAiKeyRequestCustomConfigFromJSONTyped,
  UpdateAiKeyRequestCustomConfigToJSON,
} from './UpdateAiKeyRequestCustomConfig.ts';

export interface CreateAiKeyTestRequest {
  provider: CreateAiKeyTestRequestProviderEnum;
  apiKey: string;
  customConfig?: UpdateAiKeyRequestCustomConfig;
}

export enum CreateAiKeyTestRequestProviderEnum {
  Custom = 'custom',
  Openai = 'openai',
  Anthropic = 'anthropic',
  Google = 'google',
  Groq = 'groq',
  Openrouter = 'openrouter',
  Xai = 'xai',
  Together = 'together'
}

export function CreateAiKeyTestRequestFromJSON(json: any): CreateAiKeyTestRequest {
  return CreateAiKeyTestRequestFromJSONTyped(json, false);
}

export function CreateAiKeyTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'apiKey': json['apiKey'],
    'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
  };
}

export function CreateAiKeyTestRequestToJSON(value?: CreateAiKeyTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'apiKey': value.apiKey,
    'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
  };
}

