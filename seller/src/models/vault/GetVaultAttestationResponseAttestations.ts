import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultAttestationResponseAttestations {
  id: string;
  kind: GetVaultAttestationResponseAttestationsKindEnum;
  title: string;
  firm?: string | null;
  periodStart?: string | null;
  periodEnd?: string | null;
  sampleSize?: number | null;
  unitsCounted?: number | null;
  exceptions?: number | null;
  exceptionsNote?: string | null;
  documentUrl?: string | null;
  insurer?: string | null;
  policyRef?: string | null;
  lossPayee?: string | null;
  aggregateLimitCents?: number | null;
  perOccurrenceLimitCents?: number | null;
  expiresOn?: string | null;
  expired: boolean;
  notes?: string | null;
  createdAt: string;
  withdrawnAt?: string | null;
  withdrawnReason?: string | null;
}

export enum GetVaultAttestationResponseAttestationsKindEnum {
  Other = 'other',
  PhysicalCount = 'physical_count',
  InsuranceCertificate = 'insurance_certificate',
  Soc1Type2 = 'soc1_type2',
  Soc2 = 'soc2'
}

export function GetVaultAttestationResponseAttestationsFromJSON(json: any): GetVaultAttestationResponseAttestations {
  return GetVaultAttestationResponseAttestationsFromJSONTyped(json, false);
}

export function GetVaultAttestationResponseAttestationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultAttestationResponseAttestations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'title': json['title'],
    'firm': !exists(json, 'firm') ? undefined : json['firm'],
    'periodStart': !exists(json, 'periodStart') ? undefined : json['periodStart'],
    'periodEnd': !exists(json, 'periodEnd') ? undefined : json['periodEnd'],
    'sampleSize': !exists(json, 'sampleSize') ? undefined : json['sampleSize'],
    'unitsCounted': !exists(json, 'unitsCounted') ? undefined : json['unitsCounted'],
    'exceptions': !exists(json, 'exceptions') ? undefined : json['exceptions'],
    'exceptionsNote': !exists(json, 'exceptionsNote') ? undefined : json['exceptionsNote'],
    'documentUrl': !exists(json, 'documentUrl') ? undefined : json['documentUrl'],
    'insurer': !exists(json, 'insurer') ? undefined : json['insurer'],
    'policyRef': !exists(json, 'policyRef') ? undefined : json['policyRef'],
    'lossPayee': !exists(json, 'lossPayee') ? undefined : json['lossPayee'],
    'aggregateLimitCents': !exists(json, 'aggregateLimitCents') ? undefined : json['aggregateLimitCents'],
    'perOccurrenceLimitCents': !exists(json, 'perOccurrenceLimitCents') ? undefined : json['perOccurrenceLimitCents'],
    'expiresOn': !exists(json, 'expiresOn') ? undefined : json['expiresOn'],
    'expired': json['expired'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'createdAt': json['createdAt'],
    'withdrawnAt': !exists(json, 'withdrawnAt') ? undefined : json['withdrawnAt'],
    'withdrawnReason': !exists(json, 'withdrawnReason') ? undefined : json['withdrawnReason'],
  };
}

export function GetVaultAttestationResponseAttestationsToJSON(value?: GetVaultAttestationResponseAttestations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'title': value.title,
    'firm': value.firm,
    'periodStart': value.periodStart,
    'periodEnd': value.periodEnd,
    'sampleSize': value.sampleSize,
    'unitsCounted': value.unitsCounted,
    'exceptions': value.exceptions,
    'exceptionsNote': value.exceptionsNote,
    'documentUrl': value.documentUrl,
    'insurer': value.insurer,
    'policyRef': value.policyRef,
    'lossPayee': value.lossPayee,
    'aggregateLimitCents': value.aggregateLimitCents,
    'perOccurrenceLimitCents': value.perOccurrenceLimitCents,
    'expiresOn': value.expiresOn,
    'expired': value.expired,
    'notes': value.notes,
    'createdAt': value.createdAt,
    'withdrawnAt': value.withdrawnAt,
    'withdrawnReason': value.withdrawnReason,
  };
}

