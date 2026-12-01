import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketModeResponseExplain,
  GetVaultMarketModeResponseExplainFromJSON,
  GetVaultMarketModeResponseExplainFromJSONTyped,
  GetVaultMarketModeResponseExplainToJSON,
} from './GetVaultMarketModeResponseExplain.ts';

export interface GetVaultMarketModeResponse {
  mode: GetVaultMarketModeResponseModeEnum;
  source: GetVaultMarketModeResponseSourceEnum;
  at: string;
  signedIn: boolean;
  explain: GetVaultMarketModeResponseExplain;
}

export enum GetVaultMarketModeResponseModeEnum {
  Pro = 'pro',
  Simple = 'simple'
}/**
*/
export enum GetVaultMarketModeResponseSourceEnum {
  Default = 'default',
  Chosen = 'chosen'
}

export function GetVaultMarketModeResponseFromJSON(json: any): GetVaultMarketModeResponse {
  return GetVaultMarketModeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketModeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketModeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'source': json['source'],
    'at': json['at'],
    'signedIn': json['signedIn'],
    'explain': GetVaultMarketModeResponseExplainFromJSON(json['explain']),
  };
}

export function GetVaultMarketModeResponseToJSON(value?: GetVaultMarketModeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'source': value.source,
    'at': value.at,
    'signedIn': value.signedIn,
    'explain': GetVaultMarketModeResponseExplainToJSON(value.explain),
  };
}

