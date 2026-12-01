import { exists } from '../../runtime.ts';
import { CreateBuyerAgentSessionActResponseQuotePriceCheck, CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON, CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON } from './CreateBuyerAgentSessionActResponseQuotePriceCheck.ts';
export interface CreateBuyerAgentSessionTurnResponseOptions {
	n: number;
	slug: string;
	title: string;
	priceCents: number;
	salePriceCents?: number | null;
	compareAtCents?: number | null;
	thumbnail?: string | null;
	brand?: string | null;
	condition?: string | null;
	size?: string | null;
	sellerDisplayName?: string | null;
	facts: Array<string>;
	reason: string;
	priceCheck?: CreateBuyerAgentSessionActResponseQuotePriceCheck | null;
	/** The world object it stands as, and the seller's public shop room (world-picks.ts). */
	model?: string | null;
	shopSlug?: string | null;
}
export function CreateBuyerAgentSessionTurnResponseOptionsFromJSON(json: any): CreateBuyerAgentSessionTurnResponseOptions {
	return CreateBuyerAgentSessionTurnResponseOptionsFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionTurnResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponseOptions {
	if (json == null) return json;
	return {
		'n': json['n'],
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'salePriceCents': json['salePriceCents'] ?? undefined,
		'compareAtCents': json['compareAtCents'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'size': json['size'] ?? undefined,
		'sellerDisplayName': json['sellerDisplayName'] ?? undefined,
		'facts': json['facts'],
		'reason': json['reason'],
		'priceCheck': !exists(json, 'priceCheck') ? undefined : CreateBuyerAgentSessionActResponseQuotePriceCheckFromJSON(json['priceCheck']),
		'model': json['model'] ?? undefined,
		'shopSlug': json['shopSlug'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionTurnResponseOptionsToJSON(value?: CreateBuyerAgentSessionTurnResponseOptions | null): any {
	if (value == null) return value;
	return {
		'n': value.n,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'salePriceCents': value.salePriceCents,
		'compareAtCents': value.compareAtCents,
		'thumbnail': value.thumbnail,
		'brand': value.brand,
		'condition': value.condition,
		'size': value.size,
		'sellerDisplayName': value.sellerDisplayName,
		'facts': value.facts,
		'reason': value.reason,
		'priceCheck': CreateBuyerAgentSessionActResponseQuotePriceCheckToJSON(value.priceCheck),
		'model': value.model,
		'shopSlug': value.shopSlug,
	};
}
