import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseEventsChain {
  receiptNo: string;
  seq: number;
  status: string;
  holderHash: string;
  prevHash: string;
  hash: string;
}

export function GetVaultMarketUnitStoryResponseEventsChainFromJSON(json: any): GetVaultMarketUnitStoryResponseEventsChain {
  return GetVaultMarketUnitStoryResponseEventsChainFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseEventsChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEventsChain {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptNo': json['receiptNo'],
    'seq': json['seq'],
    'status': json['status'],
    'holderHash': json['holderHash'],
    'prevHash': json['prevHash'],
    'hash': json['hash'],
  };
}

export function GetVaultMarketUnitStoryResponseEventsChainToJSON(value?: GetVaultMarketUnitStoryResponseEventsChain | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptNo': value.receiptNo,
    'seq': value.seq,
    'status': value.status,
    'holderHash': value.holderHash,
    'prevHash': value.prevHash,
    'hash': value.hash,
  };
}

