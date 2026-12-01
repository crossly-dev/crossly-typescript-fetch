import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiKeyResponseKeyCustomConfig,
  CreateAiKeyResponseKeyCustomConfigFromJSON,
  CreateAiKeyResponseKeyCustomConfigFromJSONTyped,
  CreateAiKeyResponseKeyCustomConfigToJSON,
} from './CreateAiKeyResponseKeyCustomConfig.ts';
import {
  GetAiRoutingResponseImage,
  GetAiRoutingResponseImageFromJSON,
  GetAiRoutingResponseImageFromJSONTyped,
  GetAiRoutingResponseImageToJSON,
} from './GetAiRoutingResponseImage.ts';
import {
  GetAiStatusResponseOneOfCapabilities,
  GetAiStatusResponseOneOfCapabilitiesFromJSON,
  GetAiStatusResponseOneOfCapabilitiesFromJSONTyped,
  GetAiStatusResponseOneOfCapabilitiesToJSON,
} from './GetAiStatusResponseOneOfCapabilities.ts';

export interface GetAiStatusResponse {
  hasKey: boolean;
  aiEnabled: boolean;
  activeProvider?: GetAiStatusResponseActiveProviderEnum;
  capabilities: GetAiStatusResponseOneOfCapabilities;
  actions: any | null;
  limited?: boolean;
  providers?: { [key: string]: any; };
  customConfig?: CreateAiKeyResponseKeyCustomConfig | null;
  image?: GetAiRoutingResponseImage;
}

export enum GetAiStatusResponseActiveProviderEnum {
  Custom = 'custom',
  Openai = 'openai',
  Anthropic = 'anthropic',
  Google = 'google',
  Groq = 'groq',
  Openrouter = 'openrouter',
  Xai = 'xai',
  Together = 'together'
}

export function GetAiStatusResponseFromJSON(json: any): GetAiStatusResponse {
  return GetAiStatusResponseFromJSONTyped(json, false);
}

export function GetAiStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hasKey': json['hasKey'],
    'aiEnabled': json['aiEnabled'],
    'activeProvider': !exists(json, 'activeProvider') ? undefined : json['activeProvider'],
    'capabilities': GetAiStatusResponseOneOfCapabilitiesFromJSON(json['capabilities']),
    'actions': json['actions'],
    'limited': !exists(json, 'limited') ? undefined : json['limited'],
    'providers': !exists(json, 'providers') ? undefined : json['providers'],
    'customConfig': !exists(json, 'customConfig') ? undefined : CreateAiKeyResponseKeyCustomConfigFromJSON(json['customConfig']),
    'image': !exists(json, 'image') ? undefined : GetAiRoutingResponseImageFromJSON(json['image']),
  };
}

export function GetAiStatusResponseToJSON(value?: GetAiStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hasKey': value.hasKey,
    'aiEnabled': value.aiEnabled,
    'activeProvider': value.activeProvider,
    'capabilities': GetAiStatusResponseOneOfCapabilitiesToJSON(value.capabilities),
    'actions': value.actions,
    'limited': value.limited,
    'providers': value.providers,
    'customConfig': CreateAiKeyResponseKeyCustomConfigToJSON(value.customConfig),
    'image': GetAiRoutingResponseImageToJSON(value.image),
  };
}

