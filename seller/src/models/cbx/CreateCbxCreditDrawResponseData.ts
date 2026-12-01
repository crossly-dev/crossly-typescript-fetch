import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCreditDrawResponseData {
  movementId: string;
  drawnCents: number;
  baseUnitsGranted: string;
  dueAt: string;
  duplicate: boolean;
}

export function CreateCbxCreditDrawResponseDataFromJSON(json: any): CreateCbxCreditDrawResponseData {
  return CreateCbxCreditDrawResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCreditDrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditDrawResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'movementId': json['movementId'],
    'drawnCents': json['drawnCents'],
    'baseUnitsGranted': json['baseUnitsGranted'],
    'dueAt': json['dueAt'],
    'duplicate': json['duplicate'],
  };
}

export function CreateCbxCreditDrawResponseDataToJSON(value?: CreateCbxCreditDrawResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'movementId': value.movementId,
    'drawnCents': value.drawnCents,
    'baseUnitsGranted': value.baseUnitsGranted,
    'dueAt': value.dueAt,
    'duplicate': value.duplicate,
  };
}

