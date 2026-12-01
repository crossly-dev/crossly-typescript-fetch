import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveMeResponseEntriesFields,
  GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSON,
  GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSONTyped,
  GetVaultMarketProofOfReserveMeResponseEntriesFieldsToJSON,
} from './GetVaultMarketProofOfReserveMeResponseEntriesFields.ts';

export interface GetVaultMarketProofOfReserveMeResponseEntries {
  leafIndex: number;
  receiptNo?: string | null;
  fields: GetVaultMarketProofOfReserveMeResponseEntriesFields;
  salt: string;
  ownerCommitment: string;
  leafHash: string;
  proof: Array<{ [key: string]: any; }>;
}

export function GetVaultMarketProofOfReserveMeResponseEntriesFromJSON(json: any): GetVaultMarketProofOfReserveMeResponseEntries {
  return GetVaultMarketProofOfReserveMeResponseEntriesFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveMeResponseEntriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveMeResponseEntries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'leafIndex': json['leafIndex'],
    'receiptNo': !exists(json, 'receiptNo') ? undefined : json['receiptNo'],
    'fields': GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSON(json['fields']),
    'salt': json['salt'],
    'ownerCommitment': json['ownerCommitment'],
    'leafHash': json['leafHash'],
    'proof': json['proof'],
  };
}

export function GetVaultMarketProofOfReserveMeResponseEntriesToJSON(value?: GetVaultMarketProofOfReserveMeResponseEntries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'leafIndex': value.leafIndex,
    'receiptNo': value.receiptNo,
    'fields': GetVaultMarketProofOfReserveMeResponseEntriesFieldsToJSON(value.fields),
    'salt': value.salt,
    'ownerCommitment': value.ownerCommitment,
    'leafHash': value.leafHash,
    'proof': value.proof,
  };
}

