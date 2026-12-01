import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3SolanaTensorBidPlaceTxResponseTxs,
  CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON,
  CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSONTyped,
  CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON,
} from './CreateWeb3SolanaTensorBidPlaceTxResponseTxs.ts';

export interface CreateWeb3SolanaTensorBidPlaceTxResponse {
  txs: Array<CreateWeb3SolanaTensorBidPlaceTxResponseTxs>;
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON(json: any): CreateWeb3SolanaTensorBidPlaceTxResponse {
  return CreateWeb3SolanaTensorBidPlaceTxResponseFromJSONTyped(json, false);
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaTensorBidPlaceTxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txs': ((json['txs'] as Array<any>).map(CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON)),
  };
}

export function CreateWeb3SolanaTensorBidPlaceTxResponseToJSON(value?: CreateWeb3SolanaTensorBidPlaceTxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txs': ((value.txs as Array<any>).map(CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON)),
  };
}

