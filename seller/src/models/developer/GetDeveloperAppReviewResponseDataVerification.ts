import { DeveloperAppVerificationResponseDataTxtRecord, DeveloperAppVerificationResponseDataTxtRecordFromJSON, DeveloperAppVerificationResponseDataTxtRecordToJSON } from '../common/DeveloperAppVerificationResponseDataTxtRecord.ts';
export interface GetDeveloperAppReviewResponseDataVerification {
	appId: string;
	status: GetDeveloperAppReviewResponseDataVerificationStatusEnum;
	domain?: string | null;
	txtRecord: DeveloperAppVerificationResponseDataTxtRecord;
	domainVerifiedAt?: string | null;
	requestedScopes: Array<string>;
	approvedScopes: Array<string>;
	scopeDecisions: { [key: string]: any; };
	justifications: { [key: string]: any; };
	privacyPolicyUrl?: string | null;
	termsUrl?: string | null;
	supportEmail?: string | null;
	demoUrl?: string | null;
	readyToSubmit: boolean;
	blockers: Array<string>;
	submittedAt?: string | null;
	reviewedAt?: string | null;
	reviewNotes?: string | null;
	revokedAt?: string | null;
	revokeReason?: string | null;
	updatedAt: string;
}
export enum GetDeveloperAppReviewResponseDataVerificationStatusEnum {
	Draft = 'draft',
	Submitted = 'submitted',
	Rejected = 'rejected',
	Approved = 'approved',
	Revoked = 'revoked'
}
export function GetDeveloperAppReviewResponseDataVerificationFromJSON(json: any): GetDeveloperAppReviewResponseDataVerification {
	return GetDeveloperAppReviewResponseDataVerificationFromJSONTyped(json, false);
}
export function GetDeveloperAppReviewResponseDataVerificationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponseDataVerification {
	if (json == null) return json;
	return {
		'appId': json['appId'],
		'status': json['status'],
		'domain': json['domain'] ?? undefined,
		'txtRecord': DeveloperAppVerificationResponseDataTxtRecordFromJSON(json['txtRecord']),
		'domainVerifiedAt': json['domainVerifiedAt'] ?? undefined,
		'requestedScopes': json['requestedScopes'],
		'approvedScopes': json['approvedScopes'],
		'scopeDecisions': json['scopeDecisions'],
		'justifications': json['justifications'],
		'privacyPolicyUrl': json['privacyPolicyUrl'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
		'supportEmail': json['supportEmail'] ?? undefined,
		'demoUrl': json['demoUrl'] ?? undefined,
		'readyToSubmit': json['readyToSubmit'],
		'blockers': json['blockers'],
		'submittedAt': json['submittedAt'] ?? undefined,
		'reviewedAt': json['reviewedAt'] ?? undefined,
		'reviewNotes': json['reviewNotes'] ?? undefined,
		'revokedAt': json['revokedAt'] ?? undefined,
		'revokeReason': json['revokeReason'] ?? undefined,
		'updatedAt': json['updatedAt'],
	};
}
export function GetDeveloperAppReviewResponseDataVerificationToJSON(value?: GetDeveloperAppReviewResponseDataVerification | null): any {
	if (value == null) return value;
	return {
		'appId': value.appId,
		'status': value.status,
		'domain': value.domain,
		'txtRecord': DeveloperAppVerificationResponseDataTxtRecordToJSON(value.txtRecord),
		'domainVerifiedAt': value.domainVerifiedAt,
		'requestedScopes': value.requestedScopes,
		'approvedScopes': value.approvedScopes,
		'scopeDecisions': value.scopeDecisions,
		'justifications': value.justifications,
		'privacyPolicyUrl': value.privacyPolicyUrl,
		'termsUrl': value.termsUrl,
		'supportEmail': value.supportEmail,
		'demoUrl': value.demoUrl,
		'readyToSubmit': value.readyToSubmit,
		'blockers': value.blockers,
		'submittedAt': value.submittedAt,
		'reviewedAt': value.reviewedAt,
		'reviewNotes': value.reviewNotes,
		'revokedAt': value.revokedAt,
		'revokeReason': value.revokeReason,
		'updatedAt': value.updatedAt,
	};
}
