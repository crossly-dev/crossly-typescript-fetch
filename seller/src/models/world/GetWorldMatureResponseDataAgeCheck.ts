import { exists, mapValues } from '../../runtime.ts';
/**
 * The Stripe Identity age check: none | pending | needs_recheck | verified.
 */
export interface GetWorldMatureResponseDataAgeCheck {
  status: string;
  idAgeYears?: number | null;
}

export function GetWorldMatureResponseDataAgeCheckFromJSON(json: any): GetWorldMatureResponseDataAgeCheck {
  return GetWorldMatureResponseDataAgeCheckFromJSONTyped(json, false);
}

export function GetWorldMatureResponseDataAgeCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponseDataAgeCheck {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'idAgeYears': !exists(json, 'idAgeYears') ? undefined : json['idAgeYears'],
  };
}

export function GetWorldMatureResponseDataAgeCheckToJSON(value?: GetWorldMatureResponseDataAgeCheck | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'idAgeYears': value.idAgeYears,
  };
}

