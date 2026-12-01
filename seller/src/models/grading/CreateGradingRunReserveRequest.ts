import { exists, mapValues } from '../../runtime.ts';
export interface CreateGradingRunReserveRequest {
  declaredValueCents: number;
  inventoryItemId?: string | null;
  title?: string | null;
  prescreen?: boolean;
  missMode?: CreateGradingRunReserveRequestMissModeEnum;
  returnMode?: CreateGradingRunReserveRequestReturnModeEnum;
}

export enum CreateGradingRunReserveRequestMissModeEnum {
  Release = 'release',
  RollOver = 'roll_over'
}/**
*/
export enum CreateGradingRunReserveRequestReturnModeEnum {
  Vault = 'vault',
  Return = 'return'
}

export function CreateGradingRunReserveRequestFromJSON(json: any): CreateGradingRunReserveRequest {
  return CreateGradingRunReserveRequestFromJSONTyped(json, false);
}

export function CreateGradingRunReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingRunReserveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'declaredValueCents': json['declaredValueCents'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'prescreen': !exists(json, 'prescreen') ? undefined : json['prescreen'],
    'missMode': !exists(json, 'missMode') ? undefined : json['missMode'],
    'returnMode': !exists(json, 'returnMode') ? undefined : json['returnMode'],
  };
}

export function CreateGradingRunReserveRequestToJSON(value?: CreateGradingRunReserveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'declaredValueCents': value.declaredValueCents,
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'prescreen': value.prescreen,
    'missMode': value.missMode,
    'returnMode': value.returnMode,
  };
}

