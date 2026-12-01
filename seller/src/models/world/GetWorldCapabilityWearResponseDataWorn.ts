export interface GetWorldCapabilityWearResponseDataWorn {
	/** Model key — `item-tee`, `item-hoodie`. Never a URL, never an item id. */
	model: string;
	slot: string;
	/** A real, verified purchase by this wearer (and its MONTH, `YYYY-MM`: provenance, never a price). */
	verified: boolean;
	since?: string | null;
	/** What to call it on the label. Never a price. */
	label?: string | null;
	/** A seller wearing their OWN live stock: offerable in-world. False for a possession. */
	forSale?: boolean | null;
	/** The SKU's public catalog photo (Crossly CDN only), for colour and print. */
	imageUrl?: string | null;
	/** Public CATALOG product id (the /shop/market page), for "shop this". Not inventory. */
	sku?: string | null;
	/** An NFT wearable's model on OUR CDN (/api/public/mml/assets/<sha>.glb, reviewed; world-kit/wear.ts), loaded in place of a kit model (`model` = nft-wearable). Never third-party. */
	asset?: string | null;
}
export function GetWorldCapabilityWearResponseDataWornFromJSON(json: any): GetWorldCapabilityWearResponseDataWorn {
	return GetWorldCapabilityWearResponseDataWornFromJSONTyped(json, false);
}
export function GetWorldCapabilityWearResponseDataWornFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponseDataWorn {
	if (json == null) return json;
	return {
		'model': json['model'],
		'slot': json['slot'],
		'verified': json['verified'],
		'since': json['since'] ?? undefined,
		'label': json['label'] ?? undefined,
		'forSale': json['forSale'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'asset': json['asset'] ?? undefined,
	};
}
export function GetWorldCapabilityWearResponseDataWornToJSON(value?: GetWorldCapabilityWearResponseDataWorn | null): any {
	if (value == null) return value;
	return {
		'model': value.model,
		'slot': value.slot,
		'verified': value.verified,
		'since': value.since,
		'label': value.label,
		'forSale': value.forSale,
		'imageUrl': value.imageUrl,
		'sku': value.sku,
		'asset': value.asset,
	};
}
