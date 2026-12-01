import { exists, mapValues } from '../../runtime.ts';
import {
  GetWalletCrosslyResponseDataClient,
  GetWalletCrosslyResponseDataClientFromJSON,
  GetWalletCrosslyResponseDataClientFromJSONTyped,
  GetWalletCrosslyResponseDataClientToJSON,
} from './GetWalletCrosslyResponseDataClient.ts';

export interface GetWalletCrosslyResponseData {
  status: string;
  address?: string | null;
  provider?: string | null;
  configured: boolean;
  missing: Array<string>;
  client?: GetWalletCrosslyResponseDataClient | null;
  mintingConfigured: boolean;
  cards: { [key: string]: any; };
}

export function GetWalletCrosslyResponseDataFromJSON(json: any): GetWalletCrosslyResponseData {
  return GetWalletCrosslyResponseDataFromJSONTyped(json, false);
}

export function GetWalletCrosslyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWalletCrosslyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'provider': !exists(json, 'provider') ? undefined : json['provider'],
    'configured': json['configured'],
    'missing': json['missing'],
    'client': !exists(json, 'client') ? undefined : GetWalletCrosslyResponseDataClientFromJSON(json['client']),
    'mintingConfigured': json['mintingConfigured'],
    'cards': json['cards'],
  };
}

export function GetWalletCrosslyResponseDataToJSON(value?: GetWalletCrosslyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'address': value.address,
    'provider': value.provider,
    'configured': value.configured,
    'missing': value.missing,
    'client': GetWalletCrosslyResponseDataClientToJSON(value.client),
    'mintingConfigured': value.mintingConfigured,
    'cards': value.cards,
  };
}

