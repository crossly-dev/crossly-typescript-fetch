import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultAttestationResponseInsuranceKeysOverOccurrence {
  bookKey: string;
  insuredCents: number;
  overCents: number;
}

export function GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSON(json: any): GetVaultAttestationResponseInsuranceKeysOverOccurrence {
  return GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseInsuranceKeysOverOccurrence {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'insuredCents': json['insuredCents'],
    'overCents': json['overCents'],
  };
}

export function GetVaultAttestationResponseInsuranceKeysOverOccurrenceToJSON(value?: GetVaultAttestationResponseInsuranceKeysOverOccurrence | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'insuredCents': value.insuredCents,
    'overCents': value.overCents,
  };
}

