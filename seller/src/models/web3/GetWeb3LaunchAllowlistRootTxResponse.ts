import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchAllowlistRootTxResponse {
  chain: string;
  from: string;
  to: string;
  data: string;
}

export function GetWeb3LaunchAllowlistRootTxResponseFromJSON(json: any): GetWeb3LaunchAllowlistRootTxResponse {
  return GetWeb3LaunchAllowlistRootTxResponseFromJSONTyped(json, false);
}

export function GetWeb3LaunchAllowlistRootTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchAllowlistRootTxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'from': json['from'],
    'to': json['to'],
    'data': json['data'],
  };
}

export function GetWeb3LaunchAllowlistRootTxResponseToJSON(value?: GetWeb3LaunchAllowlistRootTxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'from': value.from,
    'to': value.to,
    'data': value.data,
  };
}

