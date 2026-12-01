import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValuationStatementResponseSeal {
  auditSeq?: number | null;
  auditHash?: string | null;
}

export function GetVaultMarketValuationStatementResponseSealFromJSON(json: any): GetVaultMarketValuationStatementResponseSeal {
  return GetVaultMarketValuationStatementResponseSealFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponseSeal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auditSeq': !exists(json, 'auditSeq') ? undefined : json['auditSeq'],
    'auditHash': !exists(json, 'auditHash') ? undefined : json['auditHash'],
  };
}

export function GetVaultMarketValuationStatementResponseSealToJSON(value?: GetVaultMarketValuationStatementResponseSeal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'auditSeq': value.auditSeq,
    'auditHash': value.auditHash,
  };
}

