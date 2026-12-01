import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketDcmContractResponseContract,
  GetVaultMarketDcmContractResponseContractFromJSON,
  GetVaultMarketDcmContractResponseContractFromJSONTyped,
  GetVaultMarketDcmContractResponseContractToJSON,
} from './GetVaultMarketDcmContractResponseContract.ts';

export interface GetVaultMarketDcmResponse {
  open: boolean;
  missing: Array<string>;
  dcm?: string | null;
  readOnly: string;
  note: string;
  lastSyncAt?: string | null;
  contracts: Array<GetVaultMarketDcmContractResponseContract>;
}

export function GetVaultMarketDcmResponseFromJSON(json: any): GetVaultMarketDcmResponse {
  return GetVaultMarketDcmResponseFromJSONTyped(json, false);
}

export function GetVaultMarketDcmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'open': json['open'],
    'missing': json['missing'],
    'dcm': !exists(json, 'dcm') ? undefined : json['dcm'],
    'readOnly': json['readOnly'],
    'note': json['note'],
    'lastSyncAt': !exists(json, 'lastSyncAt') ? undefined : json['lastSyncAt'],
    'contracts': ((json['contracts'] as Array<any>).map(GetVaultMarketDcmContractResponseContractFromJSON)),
  };
}

export function GetVaultMarketDcmResponseToJSON(value?: GetVaultMarketDcmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'open': value.open,
    'missing': value.missing,
    'dcm': value.dcm,
    'readOnly': value.readOnly,
    'note': value.note,
    'lastSyncAt': value.lastSyncAt,
    'contracts': ((value.contracts as Array<any>).map(GetVaultMarketDcmContractResponseContractToJSON)),
  };
}

