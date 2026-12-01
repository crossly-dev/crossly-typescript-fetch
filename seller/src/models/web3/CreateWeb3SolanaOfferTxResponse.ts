import { exists, mapValues } from '../../runtime.ts';
import {
  TxV0Object,
  TxV0ObjectFromJSON,
  TxV0ObjectFromJSONTyped,
  TxV0ObjectToJSON,
} from '../common/TxV0Object.ts';

export interface CreateWeb3SolanaOfferTxResponse {
  txs: Array<TxV0Object>;
  orderHash: string;
}

export function CreateWeb3SolanaOfferTxResponseFromJSON(json: any): CreateWeb3SolanaOfferTxResponse {
  return CreateWeb3SolanaOfferTxResponseFromJSONTyped(json, false);
}

export function CreateWeb3SolanaOfferTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOfferTxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txs': ((json['txs'] as Array<any>).map(TxV0ObjectFromJSON)),
    'orderHash': json['orderHash'],
  };
}

export function CreateWeb3SolanaOfferTxResponseToJSON(value?: CreateWeb3SolanaOfferTxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txs': ((value.txs as Array<any>).map(TxV0ObjectToJSON)),
    'orderHash': value.orderHash,
  };
}

