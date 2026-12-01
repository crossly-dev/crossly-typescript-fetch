import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxReserveRequest {
  reserveTokenAccount: string;
  approveTxSig?: string;
}

export function CreateCbxReserveRequestFromJSON(json: any): CreateCbxReserveRequest {
  return CreateCbxReserveRequestFromJSONTyped(json, false);
}

export function CreateCbxReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxReserveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reserveTokenAccount': json['reserveTokenAccount'],
    'approveTxSig': !exists(json, 'approveTxSig') ? undefined : json['approveTxSig'],
  };
}

export function CreateCbxReserveRequestToJSON(value?: CreateCbxReserveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reserveTokenAccount': value.reserveTokenAccount,
    'approveTxSig': value.approveTxSig,
  };
}

