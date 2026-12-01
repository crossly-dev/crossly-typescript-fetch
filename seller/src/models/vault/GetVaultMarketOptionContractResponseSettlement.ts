import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionContractResponseSettlement {
  contractId: string;
  valueCents: number;
  source: string;
  sourceDay: string;
  flagged: boolean;
  note: string;
  payload: { [key: string]: any; };
  prevHash: string;
  hash: string;
  seq: number;
  at: string;
}

export function GetVaultMarketOptionContractResponseSettlementFromJSON(json: any): GetVaultMarketOptionContractResponseSettlement {
  return GetVaultMarketOptionContractResponseSettlementFromJSONTyped(json, false);
}

export function GetVaultMarketOptionContractResponseSettlementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractResponseSettlement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'valueCents': json['valueCents'],
    'source': json['source'],
    'sourceDay': json['sourceDay'],
    'flagged': json['flagged'],
    'note': json['note'],
    'payload': json['payload'],
    'prevHash': json['prevHash'],
    'hash': json['hash'],
    'seq': json['seq'],
    'at': json['at'],
  };
}

export function GetVaultMarketOptionContractResponseSettlementToJSON(value?: GetVaultMarketOptionContractResponseSettlement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'valueCents': value.valueCents,
    'source': value.source,
    'sourceDay': value.sourceDay,
    'flagged': value.flagged,
    'note': value.note,
    'payload': value.payload,
    'prevHash': value.prevHash,
    'hash': value.hash,
    'seq': value.seq,
    'at': value.at,
  };
}

