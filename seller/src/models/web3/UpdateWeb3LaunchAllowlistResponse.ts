import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWeb3LaunchAllowlistResponseRootTx,
  UpdateWeb3LaunchAllowlistResponseRootTxFromJSON,
  UpdateWeb3LaunchAllowlistResponseRootTxFromJSONTyped,
  UpdateWeb3LaunchAllowlistResponseRootTxToJSON,
} from './UpdateWeb3LaunchAllowlistResponseRootTx.ts';

export interface UpdateWeb3LaunchAllowlistResponse {
  count: number;
  rejected: Array<string>;
  root?: string | null;
  rootTx?: UpdateWeb3LaunchAllowlistResponseRootTx | null;
}

export function UpdateWeb3LaunchAllowlistResponseFromJSON(json: any): UpdateWeb3LaunchAllowlistResponse {
  return UpdateWeb3LaunchAllowlistResponseFromJSONTyped(json, false);
}

export function UpdateWeb3LaunchAllowlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3LaunchAllowlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'rejected': json['rejected'],
    'root': !exists(json, 'root') ? undefined : json['root'],
    'rootTx': !exists(json, 'rootTx') ? undefined : UpdateWeb3LaunchAllowlistResponseRootTxFromJSON(json['rootTx']),
  };
}

export function UpdateWeb3LaunchAllowlistResponseToJSON(value?: UpdateWeb3LaunchAllowlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'rejected': value.rejected,
    'root': value.root,
    'rootTx': UpdateWeb3LaunchAllowlistResponseRootTxToJSON(value.rootTx),
  };
}

