import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValuationStatementVerifyResponseSeal {
  auditSeq?: number | null;
  ok: boolean;
}

export function GetVaultMarketValuationStatementVerifyResponseSealFromJSON(json: any): GetVaultMarketValuationStatementVerifyResponseSeal {
  return GetVaultMarketValuationStatementVerifyResponseSealFromJSONTyped(json, false);
}

export function GetVaultMarketValuationStatementVerifyResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementVerifyResponseSeal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auditSeq': !exists(json, 'auditSeq') ? undefined : json['auditSeq'],
    'ok': json['ok'],
  };
}

export function GetVaultMarketValuationStatementVerifyResponseSealToJSON(value?: GetVaultMarketValuationStatementVerifyResponseSeal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'auditSeq': value.auditSeq,
    'ok': value.ok,
  };
}

