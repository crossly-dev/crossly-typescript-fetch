import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOracleResponseLast24h {
  published: number;
  skipped: number;
  failed: number;
}

export function GetVaultMarketOracleResponseLast24hFromJSON(json: any): GetVaultMarketOracleResponseLast24h {
  return GetVaultMarketOracleResponseLast24hFromJSONTyped(json, false);
}

export function GetVaultMarketOracleResponseLast24hFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOracleResponseLast24h {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'published': json['published'],
    'skipped': json['skipped'],
    'failed': json['failed'],
  };
}

export function GetVaultMarketOracleResponseLast24hToJSON(value?: GetVaultMarketOracleResponseLast24h | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'published': value.published,
    'skipped': value.skipped,
    'failed': value.failed,
  };
}

