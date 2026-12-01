import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxReserveResponseData {
  delegationId: string;
  reserveTokenAccount: string;
  reserveOwner: string;
  delegate: string;
  allowanceBaseUnits: string;
  expiresAt: string;
}

export function CreateCbxReserveResponseDataFromJSON(json: any): CreateCbxReserveResponseData {
  return CreateCbxReserveResponseDataFromJSONTyped(json, false);
}

export function CreateCbxReserveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxReserveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'delegationId': json['delegationId'],
    'reserveTokenAccount': json['reserveTokenAccount'],
    'reserveOwner': json['reserveOwner'],
    'delegate': json['delegate'],
    'allowanceBaseUnits': json['allowanceBaseUnits'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateCbxReserveResponseDataToJSON(value?: CreateCbxReserveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'delegationId': value.delegationId,
    'reserveTokenAccount': value.reserveTokenAccount,
    'reserveOwner': value.reserveOwner,
    'delegate': value.delegate,
    'allowanceBaseUnits': value.allowanceBaseUnits,
    'expiresAt': value.expiresAt,
  };
}

