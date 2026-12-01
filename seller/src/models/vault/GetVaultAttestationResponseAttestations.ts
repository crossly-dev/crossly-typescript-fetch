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
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'title': json['title'],
		'firm': json['firm'] ?? undefined,
		'periodStart': json['periodStart'] ?? undefined,
		'periodEnd': json['periodEnd'] ?? undefined,
		'sampleSize': json['sampleSize'] ?? undefined,
		'unitsCounted': json['unitsCounted'] ?? undefined,
		'exceptions': json['exceptions'] ?? undefined,
		'exceptionsNote': json['exceptionsNote'] ?? undefined,
		'documentUrl': json['documentUrl'] ?? undefined,
		'insurer': json['insurer'] ?? undefined,
		'policyRef': json['policyRef'] ?? undefined,
		'lossPayee': json['lossPayee'] ?? undefined,
		'aggregateLimitCents': json['aggregateLimitCents'] ?? undefined,
		'perOccurrenceLimitCents': json['perOccurrenceLimitCents'] ?? undefined,
		'expiresOn': json['expiresOn'] ?? undefined,
		'expired': json['expired'],
		'notes': json['notes'] ?? undefined,
		'createdAt': json['createdAt'],
		'withdrawnAt': json['withdrawnAt'] ?? undefined,
		'withdrawnReason': json['withdrawnReason'] ?? undefined,
	};
}
export function GetVaultAttestationResponseAttestationsToJSON(value?: GetVaultAttestationResponseAttestations | null): any {
	if (value == null) return value;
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
