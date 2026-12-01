import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProofOfReserveMeResponseEntriesFields {
  unitId: string;
  bookKey: string;
  certNo?: string | null;
  status: string;
  liened: boolean;
  loaned: boolean;
}

export function GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSON(json: any): GetVaultMarketProofOfReserveMeResponseEntriesFields {
  return GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveMeResponseEntriesFields {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': json['unitId'],
    'bookKey': json['bookKey'],
    'certNo': !exists(json, 'certNo') ? undefined : json['certNo'],
    'status': json['status'],
    'liened': json['liened'],
    'loaned': json['loaned'],
  };
}

export function GetVaultMarketProofOfReserveMeResponseEntriesFieldsToJSON(value?: GetVaultMarketProofOfReserveMeResponseEntriesFields | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'bookKey': value.bookKey,
    'certNo': value.certNo,
    'status': value.status,
    'liened': value.liened,
    'loaned': value.loaned,
  };
}

