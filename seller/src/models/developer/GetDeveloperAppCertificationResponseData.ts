import { exists } from '../../runtime.ts';
import { DeveloperAppCertificationResponseDataEvidence, DeveloperAppCertificationResponseDataEvidenceFromJSON, DeveloperAppCertificationResponseDataEvidenceToJSON } from '../common/DeveloperAppCertificationResponseDataEvidence.ts';
import { DeveloperAppCertificationResponseDataLastRun, DeveloperAppCertificationResponseDataLastRunFromJSON, DeveloperAppCertificationResponseDataLastRunToJSON } from '../common/DeveloperAppCertificationResponseDataLastRun.ts';
export interface GetDeveloperAppCertificationResponseData {
	id: string;
	appId: string;
	status: GetDeveloperAppCertificationResponseDataStatusEnum;
	clientName: string;
	platform: GetDeveloperAppCertificationResponseDataPlatformEnum;
	clientVersion: string;
	buildUrl?: string | null;
	sourceUrl?: string | null;
	description: string;
	evidence: Array<DeveloperAppCertificationResponseDataEvidence>;
	passedRunId?: string | null;
	certifiedVersion?: string | null;
	/** The latest passing run is for the version being applied for. */
	readyToSubmit: boolean;
	blockers: Array<string>;
	lastRun?: DeveloperAppCertificationResponseDataLastRun | null;
	submittedAt?: string | null;
	reviewedAt?: string | null;
	reviewNotes?: string | null;
	approvedAt?: string | null;
	revokedAt?: string | null;
	revokeReason?: string | null;
	updatedAt: string;
}
export enum GetDeveloperAppCertificationResponseDataStatusEnum {
	Draft = 'draft',
	Submitted = 'submitted',
	Rejected = 'rejected',
	Approved = 'approved',
	Revoked = 'revoked'
}/**
*/
export enum GetDeveloperAppCertificationResponseDataPlatformEnum {
	Other = 'other',
	Web = 'web',
	Windows = 'windows',
	Ios = 'ios',
	Android = 'android',
	Macos = 'macos',
	Linux = 'linux',
	Godot = 'godot',
	Xr = 'xr',
	Console = 'console',
	Bot = 'bot'
}
export function GetDeveloperAppCertificationResponseDataFromJSON(json: any): GetDeveloperAppCertificationResponseData {
	return GetDeveloperAppCertificationResponseDataFromJSONTyped(json, false);
}
export function GetDeveloperAppCertificationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppCertificationResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'appId': json['appId'],
		'status': json['status'],
		'clientName': json['clientName'],
		'platform': json['platform'],
		'clientVersion': json['clientVersion'],
		'buildUrl': json['buildUrl'] ?? undefined,
		'sourceUrl': json['sourceUrl'] ?? undefined,
		'description': json['description'],
		'evidence': ((json['evidence'] as Array<any>).map(DeveloperAppCertificationResponseDataEvidenceFromJSON)),
		'passedRunId': json['passedRunId'] ?? undefined,
		'certifiedVersion': json['certifiedVersion'] ?? undefined,
		'readyToSubmit': json['readyToSubmit'],
		'blockers': json['blockers'],
		'lastRun': !exists(json, 'lastRun') ? undefined : DeveloperAppCertificationResponseDataLastRunFromJSON(json['lastRun']),
		'submittedAt': json['submittedAt'] ?? undefined,
		'reviewedAt': json['reviewedAt'] ?? undefined,
		'reviewNotes': json['reviewNotes'] ?? undefined,
		'approvedAt': json['approvedAt'] ?? undefined,
		'revokedAt': json['revokedAt'] ?? undefined,
		'revokeReason': json['revokeReason'] ?? undefined,
		'updatedAt': json['updatedAt'],
	};
}
export function GetDeveloperAppCertificationResponseDataToJSON(value?: GetDeveloperAppCertificationResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'appId': value.appId,
		'status': value.status,
		'clientName': value.clientName,
		'platform': value.platform,
		'clientVersion': value.clientVersion,
		'buildUrl': value.buildUrl,
		'sourceUrl': value.sourceUrl,
		'description': value.description,
		'evidence': ((value.evidence as Array<any>).map(DeveloperAppCertificationResponseDataEvidenceToJSON)),
		'passedRunId': value.passedRunId,
		'certifiedVersion': value.certifiedVersion,
		'readyToSubmit': value.readyToSubmit,
		'blockers': value.blockers,
		'lastRun': DeveloperAppCertificationResponseDataLastRunToJSON(value.lastRun),
		'submittedAt': value.submittedAt,
		'reviewedAt': value.reviewedAt,
		'reviewNotes': value.reviewNotes,
		'approvedAt': value.approvedAt,
		'revokedAt': value.revokedAt,
		'revokeReason': value.revokeReason,
		'updatedAt': value.updatedAt,
	};
}
