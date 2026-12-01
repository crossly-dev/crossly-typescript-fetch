import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultReceiptResponseChain {
  ok: boolean;
  brokenAtSeq?: number | null;
  events: number;
}

export function GetVaultReceiptResponseChainFromJSON(json: any): GetVaultReceiptResponseChain {
  return GetVaultReceiptResponseChainFromJSONTyped(json, false);
}

export function GetVaultReceiptResponseChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponseChain {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'brokenAtSeq': !exists(json, 'brokenAtSeq') ? undefined : json['brokenAtSeq'],
    'events': json['events'],
  };
}

export function GetVaultReceiptResponseChainToJSON(value?: GetVaultReceiptResponseChain | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'brokenAtSeq': value.brokenAtSeq,
    'events': value.events,
  };
}

