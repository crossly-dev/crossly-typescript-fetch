import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWeb3LaunchAllowlistResponseRootTx {
  chain: string;
  from: string;
  to: string;
  data: string;
}

export function UpdateWeb3LaunchAllowlistResponseRootTxFromJSON(json: any): UpdateWeb3LaunchAllowlistResponseRootTx {
  return UpdateWeb3LaunchAllowlistResponseRootTxFromJSONTyped(json, false);
}

export function UpdateWeb3LaunchAllowlistResponseRootTxFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3LaunchAllowlistResponseRootTx {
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

export function UpdateWeb3LaunchAllowlistResponseRootTxToJSON(value?: UpdateWeb3LaunchAllowlistResponseRootTx | null): any {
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

