import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketUnitStoryResponseChainBroken {
  receiptNo: string;
  seq?: number | null;
}

export function GetVaultMarketUnitStoryResponseChainBrokenFromJSON(json: any): GetVaultMarketUnitStoryResponseChainBroken {
  return GetVaultMarketUnitStoryResponseChainBrokenFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseChainBrokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseChainBroken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receiptNo': json['receiptNo'],
    'seq': !exists(json, 'seq') ? undefined : json['seq'],
  };
}

export function GetVaultMarketUnitStoryResponseChainBrokenToJSON(value?: GetVaultMarketUnitStoryResponseChainBroken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receiptNo': value.receiptNo,
    'seq': value.seq,
  };
}

