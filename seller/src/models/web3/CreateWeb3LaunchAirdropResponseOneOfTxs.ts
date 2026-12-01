import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3LaunchAirdropResponseOneOfTxs {
  idx: number;
  asset: string;
  to: string;
  transactionBase64: string;
}

export function CreateWeb3LaunchAirdropResponseOneOfTxsFromJSON(json: any): CreateWeb3LaunchAirdropResponseOneOfTxs {
  return CreateWeb3LaunchAirdropResponseOneOfTxsFromJSONTyped(json, false);
}

export function CreateWeb3LaunchAirdropResponseOneOfTxsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchAirdropResponseOneOfTxs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'idx': json['idx'],
    'asset': json['asset'],
    'to': json['to'],
    'transactionBase64': json['transactionBase64'],
  };
}

export function CreateWeb3LaunchAirdropResponseOneOfTxsToJSON(value?: CreateWeb3LaunchAirdropResponseOneOfTxs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'idx': value.idx,
    'asset': value.asset,
    'to': value.to,
    'transactionBase64': value.transactionBase64,
  };
}

