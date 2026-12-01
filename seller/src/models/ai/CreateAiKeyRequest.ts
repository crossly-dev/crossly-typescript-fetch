import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyResponseKeyGrants,
  CreateAiKeyResponseKeyGrantsFromJSON,
  CreateAiKeyResponseKeyGrantsFromJSONTyped,
  CreateAiKeyResponseKeyGrantsToJSON,
} from './CreateAiKeyResponseKeyGrants.ts';
import {
  UpdateAiKeyRequestCustomConfig,
  UpdateAiKeyRequestCustomConfigFromJSON,
  UpdateAiKeyRequestCustomConfigFromJSONTyped,
  UpdateAiKeyRequestCustomConfigToJSON,
} from './UpdateAiKeyRequestCustomConfig.ts';

export interface CreateAiKeyRequest {
  provider: CreateAiKeyRequestProviderEnum;
  apiKey: string;
  label?: string | null;
  customConfig?: UpdateAiKeyRequestCustomConfig;
  grants?: Array<CreateAiKeyResponseKeyGrants>;
  test?: boolean;
}

export enum CreateAiKeyRequestProviderEnum {
  Custom = 'custom',
  Openai = 'openai',
  Anthropic = 'anthropic',
  Google = 'google',
  Groq = 'groq',
  Openrouter = 'openrouter',
  Xai = 'xai',
  Together = 'together'
}

export function CreateAiKeyRequestFromJSON(json: any): CreateAiKeyRequest {
  return CreateAiKeyRequestFromJSONTyped(json, false);
}

export function CreateAiKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'apiKey': json['apiKey'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
    'grants': !exists(json, 'grants') ? undefined : ((json['grants'] as Array<any>).map(CreateAiKeyResponseKeyGrantsFromJSON)),
    'test': !exists(json, 'test') ? undefined : json['test'],
  };
}

export function CreateAiKeyRequestToJSON(value?: CreateAiKeyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'apiKey': value.apiKey,
    'label': value.label,
    'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
    'grants': value.grants === undefined ? undefined : ((value.grants as Array<any>).map(CreateAiKeyResponseKeyGrantsToJSON)),
    'test': value.test,
  };
}

