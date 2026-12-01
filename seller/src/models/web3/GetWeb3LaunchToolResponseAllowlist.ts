import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchToolResponseAllowlist {
  count: number;
  root?: string | null;
  onchainRoot?: string | null;
  needsRootTx: boolean;
}

export function GetWeb3LaunchToolResponseAllowlistFromJSON(json: any): GetWeb3LaunchToolResponseAllowlist {
  return GetWeb3LaunchToolResponseAllowlistFromJSONTyped(json, false);
}

export function GetWeb3LaunchToolResponseAllowlistFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseAllowlist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'root': !exists(json, 'root') ? undefined : json['root'],
    'onchainRoot': !exists(json, 'onchainRoot') ? undefined : json['onchainRoot'],
    'needsRootTx': json['needsRootTx'],
  };
}

export function GetWeb3LaunchToolResponseAllowlistToJSON(value?: GetWeb3LaunchToolResponseAllowlist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'root': value.root,
    'onchainRoot': value.onchainRoot,
    'needsRootTx': value.needsRootTx,
  };
}

