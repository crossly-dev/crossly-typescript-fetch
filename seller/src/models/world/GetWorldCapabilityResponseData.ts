import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCapabilityResponseDataTokens,
  GetWorldCapabilityResponseDataTokensFromJSON,
  GetWorldCapabilityResponseDataTokensFromJSONTyped,
  GetWorldCapabilityResponseDataTokensToJSON,
} from './GetWorldCapabilityResponseDataTokens.ts';

export interface GetWorldCapabilityResponseData {
  tokens: Array<GetWorldCapabilityResponseDataTokens>;
  /**
   * Every kind this person has from at least one token.
   */
  kinds: Array<string>;
}

export function GetWorldCapabilityResponseDataFromJSON(json: any): GetWorldCapabilityResponseData {
  return GetWorldCapabilityResponseDataFromJSONTyped(json, false);
}

export function GetWorldCapabilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tokens': ((json['tokens'] as Array<any>).map(GetWorldCapabilityResponseDataTokensFromJSON)),
    'kinds': json['kinds'],
  };
}

export function GetWorldCapabilityResponseDataToJSON(value?: GetWorldCapabilityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tokens': ((value.tokens as Array<any>).map(GetWorldCapabilityResponseDataTokensToJSON)),
    'kinds': value.kinds,
  };
}

