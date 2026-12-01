import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketValuationStatementResponseSeal {
  auditSeq: number;
  auditHash: string;
}

export function CreateVaultMarketValuationStatementResponseSealFromJSON(json: any): CreateVaultMarketValuationStatementResponseSeal {
  return CreateVaultMarketValuationStatementResponseSealFromJSONTyped(json, false);
}

export function CreateVaultMarketValuationStatementResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseSeal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'auditSeq': json['auditSeq'],
    'auditHash': json['auditHash'],
  };
}

export function CreateVaultMarketValuationStatementResponseSealToJSON(value?: CreateVaultMarketValuationStatementResponseSeal | null): any {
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

