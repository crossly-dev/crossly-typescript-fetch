import { exists } from '../../runtime.ts';
import { GetMarketplaceAdCampaignResponseDataVerbs, GetMarketplaceAdCampaignResponseDataVerbsFromJSON, GetMarketplaceAdCampaignResponseDataVerbsToJSON } from './GetMarketplaceAdCampaignResponseDataVerbs.ts';
export interface ListMarketplaceAdsItem {
	kind: string;
	/** The registry program's name (Promoted Listings General, Boosted listings …). */
	programLabel?: string;
	listingsEnrolled?: number;
	/** Sales of enrolled listings while their ad ran, in the window. */
	salesWhilePromoted?: number;
	salesWhilePromotedCents?: number;
	/** Cost-per-sale programs: those sales at each listing's rate. Null where the marketplace bills otherwise. */
	estAdFeesCents?: number | null;
	verbs?: GetMarketplaceAdCampaignResponseDataVerbs;
	platform: string;
	id?: string;
	name?: string;
	program?: ListMarketplaceAdsItemProgramEnum;
	fundingModel?: string;
	status?: string;
	ratePct?: number | null;
	dailyBudgetCents?: number | null;
	startsAt?: string | null;
	endsAt?: string | null;
	syncedAt?: string;
	state?: ListMarketplaceAdsItemStateEnum;
	/** The marketplace's programs by name. */
	programs?: Array<string>;
	uxPath?: string | null;
	note?: string | null;
}
export enum ListMarketplaceAdsItemProgramEnum {
	None = 'none',
	Bump = 'bump',
	Boost = 'boost',
	PromotedListingRate = 'promoted_listing_rate',
	CpcCampaign = 'cpc_campaign'
}/**
*/
export enum ListMarketplaceAdsItemStateEnum {
	Error = 'error',
	NotConnected = 'not_connected',
	NotSupported = 'not_supported',
	NeedsCapture = 'needs_capture'
}
export function ListMarketplaceAdsItemFromJSON(json: any): ListMarketplaceAdsItem {
	return ListMarketplaceAdsItemFromJSONTyped(json, false);
}
export function ListMarketplaceAdsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdsItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'programLabel': json['programLabel'] ?? undefined,
		'listingsEnrolled': json['listingsEnrolled'] ?? undefined,
		'salesWhilePromoted': json['salesWhilePromoted'] ?? undefined,
		'salesWhilePromotedCents': json['salesWhilePromotedCents'] ?? undefined,
		'estAdFeesCents': json['estAdFeesCents'] ?? undefined,
		'verbs': !exists(json, 'verbs') ? undefined : GetMarketplaceAdCampaignResponseDataVerbsFromJSON(json['verbs']),
		'platform': json['platform'],
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
		'program': json['program'] ?? undefined,
		'fundingModel': json['fundingModel'] ?? undefined,
		'status': json['status'] ?? undefined,
		'ratePct': json['ratePct'] ?? undefined,
		'dailyBudgetCents': json['dailyBudgetCents'] ?? undefined,
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'syncedAt': json['syncedAt'] ?? undefined,
		'state': json['state'] ?? undefined,
		'programs': json['programs'] ?? undefined,
		'uxPath': json['uxPath'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function ListMarketplaceAdsItemToJSON(value?: ListMarketplaceAdsItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'programLabel': value.programLabel,
		'listingsEnrolled': value.listingsEnrolled,
		'salesWhilePromoted': value.salesWhilePromoted,
		'salesWhilePromotedCents': value.salesWhilePromotedCents,
		'estAdFeesCents': value.estAdFeesCents,
		'verbs': GetMarketplaceAdCampaignResponseDataVerbsToJSON(value.verbs),
		'platform': value.platform,
		'id': value.id,
		'name': value.name,
		'program': value.program,
		'fundingModel': value.fundingModel,
		'status': value.status,
		'ratePct': value.ratePct,
		'dailyBudgetCents': value.dailyBudgetCents,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'syncedAt': value.syncedAt,
		'state': value.state,
		'programs': value.programs,
		'uxPath': value.uxPath,
		'note': value.note,
	};
}
