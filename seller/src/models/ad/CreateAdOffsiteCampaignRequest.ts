export interface CreateAdOffsiteCampaignRequest {
	network: CreateAdOffsiteCampaignRequestNetworkEnum;
	category: string;
	title: string;
	priceCents: number;
	landingUrl: string;
	dailyBudgetCents: number;
	listingId?: string | null;
	condition?: string;
	imageUrl?: string;
}
export enum CreateAdOffsiteCampaignRequestNetworkEnum {
	Google = 'google',
	Tiktok = 'tiktok',
	Reddit = 'reddit',
	Meta = 'meta',
	Pinterest = 'pinterest'
}
export function CreateAdOffsiteCampaignRequestFromJSON(json: any): CreateAdOffsiteCampaignRequest {
	return CreateAdOffsiteCampaignRequestFromJSONTyped(json, false);
}
export function CreateAdOffsiteCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteCampaignRequest {
	if (json == null) return json;
	return {
		'network': json['network'],
		'category': json['category'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'landingUrl': json['landingUrl'],
		'dailyBudgetCents': json['dailyBudgetCents'],
		'listingId': json['listingId'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function CreateAdOffsiteCampaignRequestToJSON(value?: CreateAdOffsiteCampaignRequest | null): any {
	if (value == null) return value;
	return {
		'network': value.network,
		'category': value.category,
		'title': value.title,
		'priceCents': value.priceCents,
		'landingUrl': value.landingUrl,
		'dailyBudgetCents': value.dailyBudgetCents,
		'listingId': value.listingId,
		'condition': value.condition,
		'imageUrl': value.imageUrl,
	};
}
