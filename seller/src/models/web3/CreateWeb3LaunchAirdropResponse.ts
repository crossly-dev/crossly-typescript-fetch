import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3LaunchAirdropResponse {
  txs: any | null;
  blockhash?: string;
  lastValidBlockHeight?: number;
  chain: string;
  recipients: number;
  from?: string;
}

export function CreateWeb3LaunchAirdropResponseFromJSON(json: any): CreateWeb3LaunchAirdropResponse {
  return CreateWeb3LaunchAirdropResponseFromJSONTyped(json, false);
}

export function CreateWeb3LaunchAirdropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchAirdropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'txs': json['txs'],
    'blockhash': !exists(json, 'blockhash') ? undefined : json['blockhash'],
    'lastValidBlockHeight': !exists(json, 'lastValidBlockHeight') ? undefined : json['lastValidBlockHeight'],
    'chain': json['chain'],
    'recipients': json['recipients'],
    'from': !exists(json, 'from') ? undefined : json['from'],
  };
}

export function CreateWeb3LaunchAirdropResponseToJSON(value?: CreateWeb3LaunchAirdropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'txs': value.txs,
    'blockhash': value.blockhash,
    'lastValidBlockHeight': value.lastValidBlockHeight,
    'chain': value.chain,
    'recipients': value.recipients,
    'from': value.from,
  };
}

