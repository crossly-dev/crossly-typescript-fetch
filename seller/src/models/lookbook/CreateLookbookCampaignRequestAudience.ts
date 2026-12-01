export interface CreateLookbookCampaignRequestAudience {
	kind: CreateLookbookCampaignRequestAudienceKindEnum;
}
export enum CreateLookbookCampaignRequestAudienceKindEnum {
	Repeat = 'repeat',
	All = 'all',
	Segment = 'segment',
	Subscribers = 'subscribers',
	Handles = 'handles'
}
export function CreateLookbookCampaignRequestAudienceFromJSON(json: any): CreateLookbookCampaignRequestAudience {
	return CreateLookbookCampaignRequestAudienceFromJSONTyped(json, false);
}
export function CreateLookbookCampaignRequestAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignRequestAudience {
	if (json == null) return json;
	return {
		'kind': json['kind'],
	};
}
export function CreateLookbookCampaignRequestAudienceToJSON(value?: CreateLookbookCampaignRequestAudience | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
	};
}
