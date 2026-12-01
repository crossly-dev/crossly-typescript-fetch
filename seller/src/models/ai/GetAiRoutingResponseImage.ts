import { exists, mapValues } from '../../runtime.ts';
import {
  GetAiRoutingResponseImageSupportedProvidersItem,
  GetAiRoutingResponseImageSupportedProvidersItemFromJSON,
  GetAiRoutingResponseImageSupportedProvidersItemFromJSONTyped,
  GetAiRoutingResponseImageSupportedProvidersItemToJSON,
} from './GetAiRoutingResponseImageSupportedProvidersItem.ts';

export interface GetAiRoutingResponseImage {
  /**
   * The explicit choice (grant or pin); null = automatic.
   */
  provider?: GetAiRoutingResponseImageProviderEnum;
  model?: string | null;
  resolvedProvider?: GetAiRoutingResponseImageResolvedProviderEnum;
  resolvedModel?: string | null;
  supportedProviders: Array<GetAiRoutingResponseImageSupportedProvidersItem>;
  error?: string | null;
}

export enum GetAiRoutingResponseImageProviderEnum {
  Openai = 'openai',
  Google = 'google',
  Xai = 'xai',
  Together = 'together'
}/**
*/
export enum GetAiRoutingResponseImageResolvedProviderEnum {
  Openai = 'openai',
  Google = 'google',
  Xai = 'xai',
  Together = 'together'
}

export function GetAiRoutingResponseImageFromJSON(json: any): GetAiRoutingResponseImage {
  return GetAiRoutingResponseImageFromJSONTyped(json, false);
}

export function GetAiRoutingResponseImageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiRoutingResponseImage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': !exists(json, 'provider') ? undefined : json['provider'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'resolvedProvider': !exists(json, 'resolvedProvider') ? undefined : json['resolvedProvider'],
    'resolvedModel': !exists(json, 'resolvedModel') ? undefined : json['resolvedModel'],
    'supportedProviders': ((json['supportedProviders'] as Array<any>).map(GetAiRoutingResponseImageSupportedProvidersItemFromJSON)),
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function GetAiRoutingResponseImageToJSON(value?: GetAiRoutingResponseImage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'model': value.model,
    'resolvedProvider': value.resolvedProvider,
    'resolvedModel': value.resolvedModel,
    'supportedProviders': ((value.supportedProviders as Array<any>).map(GetAiRoutingResponseImageSupportedProvidersItemToJSON)),
    'error': value.error,
  };
}

