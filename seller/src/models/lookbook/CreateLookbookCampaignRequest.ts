import { CreateLookbookCampaignRequestAudience, CreateLookbookCampaignRequestAudienceFromJSON, CreateLookbookCampaignRequestAudienceToJSON } from './CreateLookbookCampaignRequestAudience.ts';
export interface CreateLookbookCampaignRequest {
	collectionId: string;
	subject: string;
	footerAddress: string;
	audience: CreateLookbookCampaignRequestAudience;
	credentialId?: string | null;
	preheader?: string | null;
	intro?: string | null;
	scheduledAt?: string | null;
	idempotencyKey?: string | null;
}
export function CreateLookbookCampaignRequestFromJSON(json: any): CreateLookbookCampaignRequest {
	return CreateLookbookCampaignRequestFromJSONTyped(json, false);
}
export function CreateLookbookCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignRequest {
	if (json == null) return json;
	return {
		'collectionId': json['collectionId'],
		'subject': json['subject'],
		'footerAddress': json['footerAddress'],
		'audience': CreateLookbookCampaignRequestAudienceFromJSON(json['audience']),
		'credentialId': json['credentialId'] ?? undefined,
		'preheader': json['preheader'] ?? undefined,
		'intro': json['intro'] ?? undefined,
		'scheduledAt': json['scheduledAt'] ?? undefined,
		'idempotencyKey': json['idempotencyKey'] ?? undefined,
	};
}
export function CreateLookbookCampaignRequestToJSON(value?: CreateLookbookCampaignRequest | null): any {
	if (value == null) return value;
	return {
		'collectionId': value.collectionId,
		'subject': value.subject,
		'footerAddress': value.footerAddress,
		'audience': CreateLookbookCampaignRequestAudienceToJSON(value.audience),
		'credentialId': value.credentialId,
		'preheader': value.preheader,
		'intro': value.intro,
		'scheduledAt': value.scheduledAt,
		'idempotencyKey': value.idempotencyKey,
	};
}
