import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchDeployTxResponse {
  chain: string;
  from: string;
  data?: string;
  collection?: string;
  transactionBase64?: string;
  lastValidBlockHeight?: number;
}

export function GetWeb3LaunchDeployTxResponseFromJSON(json: any): GetWeb3LaunchDeployTxResponse {
  return GetWeb3LaunchDeployTxResponseFromJSONTyped(json, false);
}

export function GetWeb3LaunchDeployTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchDeployTxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'from': json['from'],
    'data': !exists(json, 'data') ? undefined : json['data'],
    'collection': !exists(json, 'collection') ? undefined : json['collection'],
    'transactionBase64': !exists(json, 'transactionBase64') ? undefined : json['transactionBase64'],
    'lastValidBlockHeight': !exists(json, 'lastValidBlockHeight') ? undefined : json['lastValidBlockHeight'],
  };
}

export function GetWeb3LaunchDeployTxResponseToJSON(value?: GetWeb3LaunchDeployTxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'from': value.from,
    'data': value.data,
    'collection': value.collection,
    'transactionBase64': value.transactionBase64,
    'lastValidBlockHeight': value.lastValidBlockHeight,
  };
}

