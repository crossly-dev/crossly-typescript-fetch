import { exists, mapValues } from '../../runtime.ts';
/**
 * Crossly first: the key that takes over when the plan's allowance is used up (null when none can).
 */
export interface GetAiKeyResolutionResponseFeaturesFallback {
  source: GetAiKeyResolutionResponseFeaturesFallbackSourceEnum;
  keyId?: string | null;
  provider: string;
}

export enum GetAiKeyResolutionResponseFeaturesFallbackSourceEnum {
  Store = 'store',
  Personal = 'personal'
}

export function GetAiKeyResolutionResponseFeaturesFallbackFromJSON(json: any): GetAiKeyResolutionResponseFeaturesFallback {
  return GetAiKeyResolutionResponseFeaturesFallbackFromJSONTyped(json, false);
}

export function GetAiKeyResolutionResponseFeaturesFallbackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResolutionResponseFeaturesFallback {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'keyId': !exists(json, 'keyId') ? undefined : json['keyId'],
    'provider': json['provider'],
  };
}

export function GetAiKeyResolutionResponseFeaturesFallbackToJSON(value?: GetAiKeyResolutionResponseFeaturesFallback | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'keyId': value.keyId,
    'provider': value.provider,
  };
}

