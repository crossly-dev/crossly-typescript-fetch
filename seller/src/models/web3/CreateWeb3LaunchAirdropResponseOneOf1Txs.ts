import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3LaunchAirdropResponseOneOf1Txs {
  to: string;
  data: string;
}

export function CreateWeb3LaunchAirdropResponseOneOf1TxsFromJSON(json: any): CreateWeb3LaunchAirdropResponseOneOf1Txs {
  return CreateWeb3LaunchAirdropResponseOneOf1TxsFromJSONTyped(json, false);
}

export function CreateWeb3LaunchAirdropResponseOneOf1TxsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchAirdropResponseOneOf1Txs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
    'data': json['data'],
  };
}

export function CreateWeb3LaunchAirdropResponseOneOf1TxsToJSON(value?: CreateWeb3LaunchAirdropResponseOneOf1Txs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
    'data': value.data,
  };
}

