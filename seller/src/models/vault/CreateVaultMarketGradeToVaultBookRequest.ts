import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradeToVaultBookRequest {
  runId: string;
  declaredValueCents?: number;
  prescreen?: boolean;
  missMode?: CreateVaultMarketGradeToVaultBookRequestMissModeEnum;
}

export enum CreateVaultMarketGradeToVaultBookRequestMissModeEnum {
  Release = 'release',
  RollOver = 'roll_over'
}

export function CreateVaultMarketGradeToVaultBookRequestFromJSON(json: any): CreateVaultMarketGradeToVaultBookRequest {
  return CreateVaultMarketGradeToVaultBookRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradeToVaultBookRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradeToVaultBookRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'prescreen': !exists(json, 'prescreen') ? undefined : json['prescreen'],
    'missMode': !exists(json, 'missMode') ? undefined : json['missMode'],
  };
}

export function CreateVaultMarketGradeToVaultBookRequestToJSON(value?: CreateVaultMarketGradeToVaultBookRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'declaredValueCents': value.declaredValueCents,
    'prescreen': value.prescreen,
    'missMode': value.missMode,
  };
}

