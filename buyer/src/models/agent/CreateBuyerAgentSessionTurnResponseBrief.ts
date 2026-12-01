import { exists } from '../../runtime.ts';
import { CreateBuyerAgentSessionResponseBriefPending, CreateBuyerAgentSessionResponseBriefPendingFromJSON, CreateBuyerAgentSessionResponseBriefPendingToJSON } from './CreateBuyerAgentSessionResponseBriefPending.ts';
import { ForOccasion, ForOccasionFromJSON, ForOccasionToJSON } from '../common/ForOccasion.ts';
export interface CreateBuyerAgentSessionTurnResponseBrief {
	/** What the item is, in a few words: "chunky cream knit sweater". */
	want?: string | null;
	category?: string | null;
	brands?: Array<string> | null;
	avoidBrands?: Array<string> | null;
	/** Dollars. */
	minPrice?: number | null;
	maxPrice?: number | null;
	sizes?: Array<string> | null;
	colors?: Array<string> | null;
	/** Allowed conditions (new | like_new | good | fair). */
	conditions?: Array<string> | null;
	/** Words a match should have ("waterproof", "leather"). */
	include?: Array<string> | null;
	/** Words to stay away from ("logo", "cropped"). */
	exclude?: Array<string> | null;
	freeShipping?: boolean | null;
	/** Liked listings (slugs): "more like these". */
	anchors?: Array<string> | null;
	/** Rejected listings (slugs): never again this session, and less like them. */
	rejected?: Array<string> | null;
	/** The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). */
	photo?: boolean | null;
	gift?: ForOccasion | null;
	/** Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). */
	parts?: Array<string> | null;
	/** Dollars for ALL the parts together ("under $200 total"). */
	totalMax?: number | null;
	pending?: CreateBuyerAgentSessionResponseBriefPending | null;
	/** "Send me new picks every day" — sweep.ts posts new matches here once a day. */
	digest?: boolean | null;
	/** ISO time of the last daily picks / price-drop check (the sweep's claim). */
	digestAt?: string | null;
	/** slug -> the price (cents) a drop was last reported at, so one drop is told once. */
	dropsSeen?: { [key: string]: any; } | null;
}
export function CreateBuyerAgentSessionTurnResponseBriefFromJSON(json: any): CreateBuyerAgentSessionTurnResponseBrief {
	return CreateBuyerAgentSessionTurnResponseBriefFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionTurnResponseBriefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponseBrief {
	if (json == null) return json;
	return {
		'want': json['want'] ?? undefined,
		'category': json['category'] ?? undefined,
		'brands': json['brands'] ?? undefined,
		'avoidBrands': json['avoidBrands'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'sizes': json['sizes'] ?? undefined,
		'colors': json['colors'] ?? undefined,
		'conditions': json['conditions'] ?? undefined,
		'include': json['include'] ?? undefined,
		'exclude': json['exclude'] ?? undefined,
		'freeShipping': json['freeShipping'] ?? undefined,
		'anchors': json['anchors'] ?? undefined,
		'rejected': json['rejected'] ?? undefined,
		'photo': json['photo'] ?? undefined,
		'gift': !exists(json, 'gift') ? undefined : ForOccasionFromJSON(json['gift']),
		'parts': json['parts'] ?? undefined,
		'totalMax': json['totalMax'] ?? undefined,
		'pending': !exists(json, 'pending') ? undefined : CreateBuyerAgentSessionResponseBriefPendingFromJSON(json['pending']),
		'digest': json['digest'] ?? undefined,
		'digestAt': json['digestAt'] ?? undefined,
		'dropsSeen': json['dropsSeen'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionTurnResponseBriefToJSON(value?: CreateBuyerAgentSessionTurnResponseBrief | null): any {
	if (value == null) return value;
	return {
		'want': value.want,
		'category': value.category,
		'brands': value.brands,
		'avoidBrands': value.avoidBrands,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
		'sizes': value.sizes,
		'colors': value.colors,
		'conditions': value.conditions,
		'include': value.include,
		'exclude': value.exclude,
		'freeShipping': value.freeShipping,
		'anchors': value.anchors,
		'rejected': value.rejected,
		'photo': value.photo,
		'gift': ForOccasionToJSON(value.gift),
		'parts': value.parts,
		'totalMax': value.totalMax,
		'pending': CreateBuyerAgentSessionResponseBriefPendingToJSON(value.pending),
		'digest': value.digest,
		'digestAt': value.digestAt,
		'dropsSeen': value.dropsSeen,
	};
}
