export interface CreateSponsoredAdCampaignRequestWorldTargets {
	kind: CreateSponsoredAdCampaignRequestWorldTargetsKindEnum;
	id: string;
	bidCents?: number | null;
	status?: CreateSponsoredAdCampaignRequestWorldTargetsStatusEnum;
}
export enum CreateSponsoredAdCampaignRequestWorldTargetsKindEnum {
	Showroom = 'showroom',
	Convention = 'convention'
}/**
*/
export enum CreateSponsoredAdCampaignRequestWorldTargetsStatusEnum {
	Active = 'active',
	Paused = 'paused'
}
export function CreateSponsoredAdCampaignRequestWorldTargetsFromJSON(json: any): CreateSponsoredAdCampaignRequestWorldTargets {
	return CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped(json, false);
}
export function CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestWorldTargets {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
		'bidCents': json['bidCents'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function CreateSponsoredAdCampaignRequestWorldTargetsToJSON(value?: CreateSponsoredAdCampaignRequestWorldTargets | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
		'bidCents': value.bidCents,
		'status': value.status,
	};
}
