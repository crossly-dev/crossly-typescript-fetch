import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOracleResponseFeedsLatest {
  status: string;
  reason?: string | null;
  reasonText?: string | null;
  level?: number | null;
  confidenceBps?: number | null;
  stalenessSec?: number | null;
  at: string;
}

export function GetVaultMarketOracleResponseFeedsLatestFromJSON(json: any): GetVaultMarketOracleResponseFeedsLatest {
  return GetVaultMarketOracleResponseFeedsLatestFromJSONTyped(json, false);
}

export function GetVaultMarketOracleResponseFeedsLatestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponseFeedsLatest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'reasonText': !exists(json, 'reasonText') ? undefined : json['reasonText'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'stalenessSec': !exists(json, 'stalenessSec') ? undefined : json['stalenessSec'],
    'at': json['at'],
  };
}

export function GetVaultMarketOracleResponseFeedsLatestToJSON(value?: GetVaultMarketOracleResponseFeedsLatest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'reason': value.reason,
    'reasonText': value.reasonText,
    'level': value.level,
    'confidenceBps': value.confidenceBps,
    'stalenessSec': value.stalenessSec,
    'at': value.at,
  };
}

