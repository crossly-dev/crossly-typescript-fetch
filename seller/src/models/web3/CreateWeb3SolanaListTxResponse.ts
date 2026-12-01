import { exists, mapValues } from '../../runtime.ts';
import {
  TxV0Object,
  TxV0ObjectFromJSON,
  TxV0ObjectFromJSONTyped,
  TxV0ObjectToJSON,
} from '../common/TxV0Object.ts';

export interface CreateWeb3SolanaListTxResponse {
  /**
   * Base64 transactions (v0 or legacy), to be signed and sent in order.
   */
  txs: Array<TxV0Object>;
}

export function CreateWeb3SolanaListTxResponseFromJSON(json: any): CreateWeb3SolanaListTxResponse {
  return CreateWeb3SolanaListTxResponseFromJSONTyped(json, false);
}

export function CreateWeb3SolanaListTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaListTxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txs': ((json['txs'] as Array<any>).map(TxV0ObjectFromJSON)),
  };
}

export function CreateWeb3SolanaListTxResponseToJSON(value?: CreateWeb3SolanaListTxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txs': ((value.txs as Array<any>).map(TxV0ObjectToJSON)),
  };
}

