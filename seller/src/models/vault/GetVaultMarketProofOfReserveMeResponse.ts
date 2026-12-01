import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveByDayResponse,
  GetVaultMarketProofOfReserveByDayResponseFromJSON,
  GetVaultMarketProofOfReserveByDayResponseFromJSONTyped,
  GetVaultMarketProofOfReserveByDayResponseToJSON,
} from './GetVaultMarketProofOfReserveByDayResponse.ts';
import {
  GetVaultMarketProofOfReserveMeResponseEntries,
  GetVaultMarketProofOfReserveMeResponseEntriesFromJSON,
  GetVaultMarketProofOfReserveMeResponseEntriesFromJSONTyped,
  GetVaultMarketProofOfReserveMeResponseEntriesToJSON,
} from './GetVaultMarketProofOfReserveMeResponseEntries.ts';

export interface GetVaultMarketProofOfReserveMeResponse {
  snapshot: GetVaultMarketProofOfReserveByDayResponse;
  treeIntact?: boolean | null;
  entries: Array<GetVaultMarketProofOfReserveMeResponseEntries>;
}

export function GetVaultMarketProofOfReserveMeResponseFromJSON(json: any): GetVaultMarketProofOfReserveMeResponse {
  return GetVaultMarketProofOfReserveMeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'snapshot': GetVaultMarketProofOfReserveByDayResponseFromJSON(json['snapshot']),
    'treeIntact': !exists(json, 'treeIntact') ? undefined : json['treeIntact'],
    'entries': ((json['entries'] as Array<any>).map(GetVaultMarketProofOfReserveMeResponseEntriesFromJSON)),
  };
}

export function GetVaultMarketProofOfReserveMeResponseToJSON(value?: GetVaultMarketProofOfReserveMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'snapshot': GetVaultMarketProofOfReserveByDayResponseToJSON(value.snapshot),
    'treeIntact': value.treeIntact,
    'entries': ((value.entries as Array<any>).map(GetVaultMarketProofOfReserveMeResponseEntriesToJSON)),
  };
}

