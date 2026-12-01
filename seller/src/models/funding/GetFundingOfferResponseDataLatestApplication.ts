import { CreateFundingApplyResponseDataUseBreakdown, CreateFundingApplyResponseDataUseBreakdownFromJSON, CreateFundingApplyResponseDataUseBreakdownToJSON } from './CreateFundingApplyResponseDataUseBreakdown.ts';
export interface GetFundingOfferResponseDataLatestApplication {
	id: string;
	status: string;
	requestedCents: number;
	intendedUse: string;
	uses: Array<string>;
	useBreakdown: Array<CreateFundingApplyResponseDataUseBreakdown>;
	legalName?: string | null;
	entityType?: string | null;
	yearsOperating?: number | null;
	termDays?: number | null;
	autorepayPct?: number | null;
	documentFileIds: Array<string>;
	attestedAt?: string | null;
	termsVersion?: string | null;
	previewLimitCents: number;
	decisionReasons: Array<string>;
	creditLineId?: string | null;
	reviewNote?: string | null;
	decidedAt?: string | null;
	createdAt: string;
}
export function GetFundingOfferResponseDataLatestApplicationFromJSON(json: any): GetFundingOfferResponseDataLatestApplication {
	return GetFundingOfferResponseDataLatestApplicationFromJSONTyped(json, false);
}
export function GetFundingOfferResponseDataLatestApplicationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponseDataLatestApplication {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'requestedCents': json['requestedCents'],
		'intendedUse': json['intendedUse'],
		'uses': json['uses'],
		'useBreakdown': ((json['useBreakdown'] as Array<any>).map(CreateFundingApplyResponseDataUseBreakdownFromJSON)),
		'legalName': json['legalName'] ?? undefined,
		'entityType': json['entityType'] ?? undefined,
		'yearsOperating': json['yearsOperating'] ?? undefined,
		'termDays': json['termDays'] ?? undefined,
		'autorepayPct': json['autorepayPct'] ?? undefined,
		'documentFileIds': json['documentFileIds'],
		'attestedAt': json['attestedAt'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
		'previewLimitCents': json['previewLimitCents'],
		'decisionReasons': json['decisionReasons'],
		'creditLineId': json['creditLineId'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetFundingOfferResponseDataLatestApplicationToJSON(value?: GetFundingOfferResponseDataLatestApplication | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'requestedCents': value.requestedCents,
		'intendedUse': value.intendedUse,
		'uses': value.uses,
		'useBreakdown': ((value.useBreakdown as Array<any>).map(CreateFundingApplyResponseDataUseBreakdownToJSON)),
		'legalName': value.legalName,
		'entityType': value.entityType,
		'yearsOperating': value.yearsOperating,
		'termDays': value.termDays,
		'autorepayPct': value.autorepayPct,
		'documentFileIds': value.documentFileIds,
		'attestedAt': value.attestedAt,
		'termsVersion': value.termsVersion,
		'previewLimitCents': value.previewLimitCents,
		'decisionReasons': value.decisionReasons,
		'creditLineId': value.creditLineId,
		'reviewNote': value.reviewNote,
		'decidedAt': value.decidedAt,
		'createdAt': value.createdAt,
	};
}
