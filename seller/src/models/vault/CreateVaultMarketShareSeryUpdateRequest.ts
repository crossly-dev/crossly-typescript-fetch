export interface CreateVaultMarketShareSeryUpdateRequest {
	kind: CreateVaultMarketShareSeryUpdateRequestKindEnum;
	title: string;
	body: string;
	mediaUrl?: any | null;
	holdersOnly?: boolean | null;
}
export enum CreateVaultMarketShareSeryUpdateRequestKindEnum {
	Condition = 'condition',
	Event = 'event',
	Story = 'story',
	Provenance = 'provenance',
	Appraisal = 'appraisal',
	Exhibition = 'exhibition'
}
export function CreateVaultMarketShareSeryUpdateRequestFromJSON(json: any): CreateVaultMarketShareSeryUpdateRequest {
	return CreateVaultMarketShareSeryUpdateRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryUpdateRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'title': json['title'],
		'body': json['body'],
		'mediaUrl': json['mediaUrl'] ?? undefined,
		'holdersOnly': json['holdersOnly'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryUpdateRequestToJSON(value?: CreateVaultMarketShareSeryUpdateRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'title': value.title,
		'body': value.body,
		'mediaUrl': value.mediaUrl,
		'holdersOnly': value.holdersOnly,
	};
}
