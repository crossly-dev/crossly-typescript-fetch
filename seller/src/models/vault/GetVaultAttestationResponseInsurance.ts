import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultAttestationResponseInsuranceKeysOverOccurrence,
  GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSON,
  GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSONTyped,
  GetVaultAttestationResponseInsuranceKeysOverOccurrenceToJSON,
} from './GetVaultAttestationResponseInsuranceKeysOverOccurrence.ts';

export interface GetVaultAttestationResponseInsurance {
  certificateId?: string | null;
  certificateExpiresOn?: string | null;
  unitsWithoutInsuredValue: number;
  warningCode?: string | null;
  totalInsuredCents: number;
  aggregateLimitCents?: number | null;
  /**
   * Aggregate limit over total insured value; null without a certificate.
   */
  coverageBps?: number | null;
  /**
   * Insured value the aggregate limit does not reach.
   */
  uncoveredCents: number;
  /**
   * Keys whose units together exceed the per-occurrence limit (one loss event).
   */
  keysOverOccurrence: Array<GetVaultAttestationResponseInsuranceKeysOverOccurrence>;
  warning?: string | null;
}

export function GetVaultAttestationResponseInsuranceFromJSON(json: any): GetVaultAttestationResponseInsurance {
  return GetVaultAttestationResponseInsuranceFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseInsuranceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseInsurance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'certificateId': !exists(json, 'certificateId') ? undefined : json['certificateId'],
    'certificateExpiresOn': !exists(json, 'certificateExpiresOn') ? undefined : json['certificateExpiresOn'],
    'unitsWithoutInsuredValue': json['unitsWithoutInsuredValue'],
    'warningCode': !exists(json, 'warningCode') ? undefined : json['warningCode'],
    'totalInsuredCents': json['totalInsuredCents'],
    'aggregateLimitCents': !exists(json, 'aggregateLimitCents') ? undefined : json['aggregateLimitCents'],
    'coverageBps': !exists(json, 'coverageBps') ? undefined : json['coverageBps'],
    'uncoveredCents': json['uncoveredCents'],
    'keysOverOccurrence': ((json['keysOverOccurrence'] as Array<any>).map(GetVaultAttestationResponseInsuranceKeysOverOccurrenceFromJSON)),
    'warning': !exists(json, 'warning') ? undefined : json['warning'],
  };
}

export function GetVaultAttestationResponseInsuranceToJSON(value?: GetVaultAttestationResponseInsurance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'certificateId': value.certificateId,
    'certificateExpiresOn': value.certificateExpiresOn,
    'unitsWithoutInsuredValue': value.unitsWithoutInsuredValue,
    'warningCode': value.warningCode,
    'totalInsuredCents': value.totalInsuredCents,
    'aggregateLimitCents': value.aggregateLimitCents,
    'coverageBps': value.coverageBps,
    'uncoveredCents': value.uncoveredCents,
    'keysOverOccurrence': ((value.keysOverOccurrence as Array<any>).map(GetVaultAttestationResponseInsuranceKeysOverOccurrenceToJSON)),
    'warning': value.warning,
  };
}

