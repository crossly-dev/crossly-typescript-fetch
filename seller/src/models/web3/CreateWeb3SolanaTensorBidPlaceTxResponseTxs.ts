import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
  tx?: string | null;
  txV0: string;
  lastValidBlockHeight?: number | null;
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON(json: any): CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
  return CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSONTyped(json, false);
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tx': !exists(json, 'tx') ? undefined : json['tx'],
    'txV0': json['txV0'],
    'lastValidBlockHeight': !exists(json, 'lastValidBlockHeight') ? undefined : json['lastValidBlockHeight'],
  };
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON(value?: CreateWeb3SolanaTensorBidPlaceTxResponseTxs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tx': value.tx,
    'txV0': value.txV0,
    'lastValidBlockHeight': value.lastValidBlockHeight,
  };
}

