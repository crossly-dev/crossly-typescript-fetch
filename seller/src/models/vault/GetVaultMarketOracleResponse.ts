import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOracleResponseFeeds,
  GetVaultMarketOracleResponseFeedsFromJSON,
  GetVaultMarketOracleResponseFeedsFromJSONTyped,
  GetVaultMarketOracleResponseFeedsToJSON,
} from './GetVaultMarketOracleResponseFeeds.ts';
import {
  GetVaultMarketOracleResponseLast24h,
  GetVaultMarketOracleResponseLast24hFromJSON,
  GetVaultMarketOracleResponseLast24hFromJSONTyped,
  GetVaultMarketOracleResponseLast24hToJSON,
} from './GetVaultMarketOracleResponseLast24h.ts';
import {
  GetVaultMarketOracleResponseRules,
  GetVaultMarketOracleResponseRulesFromJSON,
  GetVaultMarketOracleResponseRulesFromJSONTyped,
  GetVaultMarketOracleResponseRulesToJSON,
} from './GetVaultMarketOracleResponseRules.ts';

export interface GetVaultMarketOracleResponse {
  label: string;
  notReadBack: string;
  open: boolean;
  missing: Array<string>;
  problem?: string | null;
  network?: GetVaultMarketOracleResponseNetworkEnum;
  pythMode?: GetVaultMarketOracleResponsePythModeEnum;
  signer?: string | null;
  everySec: number;
  version: string;
  rules: GetVaultMarketOracleResponseRules;
  feeds: Array<GetVaultMarketOracleResponseFeeds>;
  last24h: GetVaultMarketOracleResponseLast24h;
}

export enum GetVaultMarketOracleResponseNetworkEnum {
  Pyth = 'pyth',
  Switchboard = 'switchboard'
}/**
*/
export enum GetVaultMarketOracleResponsePythModeEnum {
  Agent = 'agent',
  Relayer = 'relayer'
}

export function GetVaultMarketOracleResponseFromJSON(json: any): GetVaultMarketOracleResponse {
  return GetVaultMarketOracleResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOracleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'notReadBack': json['notReadBack'],
    'open': json['open'],
    'missing': json['missing'],
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
    'network': !exists(json, 'network') ? undefined : json['network'],
    'pythMode': !exists(json, 'pythMode') ? undefined : json['pythMode'],
    'signer': !exists(json, 'signer') ? undefined : json['signer'],
    'everySec': json['everySec'],
    'version': json['version'],
    'rules': GetVaultMarketOracleResponseRulesFromJSON(json['rules']),
    'feeds': ((json['feeds'] as Array<any>).map(GetVaultMarketOracleResponseFeedsFromJSON)),
    'last24h': GetVaultMarketOracleResponseLast24hFromJSON(json['last24h']),
  };
}

export function GetVaultMarketOracleResponseToJSON(value?: GetVaultMarketOracleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'notReadBack': value.notReadBack,
    'open': value.open,
    'missing': value.missing,
    'problem': value.problem,
    'network': value.network,
    'pythMode': value.pythMode,
    'signer': value.signer,
    'everySec': value.everySec,
    'version': value.version,
    'rules': GetVaultMarketOracleResponseRulesToJSON(value.rules),
    'feeds': ((value.feeds as Array<any>).map(GetVaultMarketOracleResponseFeedsToJSON)),
    'last24h': GetVaultMarketOracleResponseLast24hToJSON(value.last24h),
  };
}

