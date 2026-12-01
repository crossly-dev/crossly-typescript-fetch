import { CreateMarketingCampaignPreviewResponseDataAudience, CreateMarketingCampaignPreviewResponseDataAudienceFromJSON, CreateMarketingCampaignPreviewResponseDataAudienceToJSON } from './CreateMarketingCampaignPreviewResponseDataAudience.ts';
import { CreateMarketingCampaignPreviewResponseDataProblems, CreateMarketingCampaignPreviewResponseDataProblemsFromJSON, CreateMarketingCampaignPreviewResponseDataProblemsToJSON } from './CreateMarketingCampaignPreviewResponseDataProblems.ts';
export interface CreateMarketingCampaignPreviewResponseData {
	audience: CreateMarketingCampaignPreviewResponseDataAudience;
	subject: string;
	from?: string | null;
	html: string;
	text: string;
	problems: Array<CreateMarketingCampaignPreviewResponseDataProblems>;
}
export function CreateMarketingCampaignPreviewResponseDataFromJSON(json: any): CreateMarketingCampaignPreviewResponseData {
	return CreateMarketingCampaignPreviewResponseDataFromJSONTyped(json, false);
}
export function CreateMarketingCampaignPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewResponseData {
	if (json == null) return json;
	return {
		'audience': CreateMarketingCampaignPreviewResponseDataAudienceFromJSON(json['audience']),
		'subject': json['subject'],
		'from': json['from'] ?? undefined,
		'html': json['html'],
		'text': json['text'],
		'problems': ((json['problems'] as Array<any>).map(CreateMarketingCampaignPreviewResponseDataProblemsFromJSON)),
	};
}
export function CreateMarketingCampaignPreviewResponseDataToJSON(value?: CreateMarketingCampaignPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'audience': CreateMarketingCampaignPreviewResponseDataAudienceToJSON(value.audience),
		'subject': value.subject,
		'from': value.from,
		'html': value.html,
		'text': value.text,
		'problems': ((value.problems as Array<any>).map(CreateMarketingCampaignPreviewResponseDataProblemsToJSON)),
	};
}
