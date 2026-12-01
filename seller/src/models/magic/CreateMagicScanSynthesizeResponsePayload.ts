import { exists } from '../../runtime.ts';
import { CreateBulkBatchItemResponseGrading, CreateBulkBatchItemResponseGradingFromJSON, CreateBulkBatchItemResponseGradingToJSON } from '../bulk/CreateBulkBatchItemResponseGrading.ts';
import { CreateMagicScanSynthesizeResponsePayloadSectionApplicability, CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityFromJSON, CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityToJSON } from './CreateMagicScanSynthesizeResponsePayloadSectionApplicability.ts';
import { CreateMeTemplateRequestCategoryPath, CreateMeTemplateRequestCategoryPathFromJSON, CreateMeTemplateRequestCategoryPathToJSON } from '../me/CreateMeTemplateRequestCategoryPath.ts';
import { CreateMeTemplateRequestDimensions, CreateMeTemplateRequestDimensionsFromJSON, CreateMeTemplateRequestDimensionsToJSON } from '../me/CreateMeTemplateRequestDimensions.ts';
export interface CreateMagicScanSynthesizeResponsePayload {
	title: string;
	description: string;
	brand?: string | null;
	/**
	 * Master form enum value — one of new/like_new/good/fair/poor. The
	 * heuristic synth maps eBay/Mercari/Poshmark condition strings into
	 * this canonical form so the UI's <Select> finds a match.
	 */
	condition?: CreateMagicScanSynthesizeResponsePayloadConditionEnum;
	grading?: CreateBulkBatchItemResponseGrading | null;
	color?: string | null;
	material?: string | null;
	size?: string | null;
	/** Poshmark/Vestiaire size system — "US", "EU", "UK", etc. */
	sizeSystem?: string | null;
	weightOz?: number | null;
	dimensions?: CreateMeTemplateRequestDimensions | null;
	/**
	 * Echoed user-selected price (cents). Set on every synthesize call
	 * so the master form's defaultPrice input gets populated regardless
	 * of which path (AI or heuristic) generated the rest.
	 */
	priceCents?: number | null;
	/**
	 * The seller's own words about this item — the pre-scan hint, or the
	 * post-scan note that supersedes it (see synthesize/seller-note.ts).
	 * Carried on the payload so the TAXONOMY resolvers see it too: category
	 * and facet picking happen in their own LLM calls, which never saw the
	 * note even after the main synthesis prompt did. A seller correcting the
	 * variant was still getting the category of the wrong one.
	 */
	sellerNote?: string | null;
	/**
	 * Comp price band (cents), outlier-trimmed — low/median/high across the
	 * matched comps. The UI surfaces the range so the seller prices
	 * strategically instead of trusting one number; priceCents defaults to
	 * the median when the seller hasn't picked.
	 */
	priceLowCents?: number | null;
	priceMedianCents?: number | null;
	priceHighCents?: number | null;
	/**
	 * Echoed seller-supplied listable-unit count from Magic List. This is
	 * the listing's ADVERTISED stock (how many of this listing to sell).
	 * Hydrates the form's `quantity` field. Undefined = leave form default (1).
	 */
	quantity?: number | null;
	/**
	 * Whether Magic List should turn this scan into a stock-tracked
	 * inventory item on first save (the "Create an inventory item" toggle
	 * on the results page). Undefined/true = create (historical default).
	 */
	createInventoryItem?: boolean | null;
	/**
	 * Physical units the seller actually has in stock — becomes the auto-
	 * created inventory item's quantity/quantityAvailable. Distinct from
	 * `quantity` (advertised stock) and `unitsPerListing` (composition).
	 * Undefined = fall back to `quantity`.
	 */
	inventoryQuantity?: number | null;
	/**
	 * How many physical units are bundled inside ONE listing (composition;
	 * e.g. a pack of 4). Becomes listing_inventory_items.quantity so the
	 * multi-channel fulfillable = floor(inventoryQuantity / unitsPerListing).
	 * Undefined = 1.
	 */
	unitsPerListing?: number | null;
	/**
	 * What the seller paid, per physical unit, in cents — the auto-created
	 * inventory item's `costBasisCents`. Nothing wrote that column from any
	 * create path, so every Magic List item had a NULL cost basis and every
	 * sale of one reported its full sale price as profit. Undefined = unknown,
	 * which stays NULL (0 would be a claim that the item was free).
	 */
	costBasisCents?: number | null;
	chosenDimensions?: CreateMeTemplateRequestDimensions | null;
	/**
	 * Every photo the seller uploaded for the source scan, primary
	 * first. The NewListingPage hydrator drops these straight into the
	 * form's images state so the seller doesn't have to re-upload.
	 */
	imageUrls?: Array<string> | null;
	category?: CreateMeTemplateRequestCategoryPath | null;
	/**
	 * eBay item-specifics: Department/Gender/Style/Pattern/Type. These
	 * drive the eBay-required aspects on the form's Item Details
	 * section. Mostly only eBay matches have them.
	 */
	department?: string | null;
	gender?: string | null;
	style?: string | null;
	pattern?: string | null;
	itemType?: string | null;
	/**
	 * Universal product code, when eBay's enriched detail surfaced it.
	 * Hydrates the master form's UPC/GTIN field.
	 */
	upc?: string | null;
	/**
	 * Seller-policy defaults. Reasonable picks based on category +
	 * averages. Leave seller free to override.
	 */
	shippingPaidBy?: CreateMagicScanSynthesizeResponsePayloadShippingPaidByEnum;
	handlingTimeDays?: string | null;
	returnsAccepted?: CreateMagicScanSynthesizeResponsePayloadReturnsAcceptedEnum;
	returnWindowDays?: string | null;
	tags?: Array<string> | null;
	/**
	 * Master-level item specifics (JSON Record<string,string[]>). Item
	 * specifics are now master-owned + fanned to every aspect platform, so the
	 * form's shared Item-specifics editor prefills from this. Mirrored from the
	 * richest resolved per-platform specifics blob (eBay after full-aspect
	 * enrichment). Undefined = no specifics.
	 */
	itemSpecifics?: string | null;
	/**
	 * Per-platform required-fields map — slotted directly into
	 * platformOverrides when the form hydrates.
	 */
	perPlatformOverrides: { [key: string]: any; };
	/**
	 * AI's confidence in the synthesis (0-1). Surfaced to the seller
	 * so they can decide whether to skim or trust + click.
	 */
	confidence: number;
	/**
	 * AI's free-text rationale for the merge — what it pulled from
	 * where. Helps the seller spot a bad merge before listing.
	 */
	notes?: string | null;
	sectionApplicability?: CreateMagicScanSynthesizeResponsePayloadSectionApplicability | null;
}
export enum CreateMagicScanSynthesizeResponsePayloadConditionEnum {
	New = 'new',
	Good = 'good',
	LikeNew = 'like_new',
	Fair = 'fair',
	Poor = 'poor',
	Refurbished = 'refurbished'
}/**
*/
export enum CreateMagicScanSynthesizeResponsePayloadShippingPaidByEnum {
	Seller = 'seller',
	Buyer = 'buyer'
}/**
*/
export enum CreateMagicScanSynthesizeResponsePayloadReturnsAcceptedEnum {
	No = 'no',
	Yes = 'yes'
}
export function CreateMagicScanSynthesizeResponsePayloadFromJSON(json: any): CreateMagicScanSynthesizeResponsePayload {
	return CreateMagicScanSynthesizeResponsePayloadFromJSONTyped(json, false);
}
export function CreateMagicScanSynthesizeResponsePayloadFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanSynthesizeResponsePayload {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
		'color': json['color'] ?? undefined,
		'material': json['material'] ?? undefined,
		'size': json['size'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'dimensions': !exists(json, 'dimensions') ? undefined : CreateMeTemplateRequestDimensionsFromJSON(json['dimensions']),
		'priceCents': json['priceCents'] ?? undefined,
		'sellerNote': json['sellerNote'] ?? undefined,
		'priceLowCents': json['priceLowCents'] ?? undefined,
		'priceMedianCents': json['priceMedianCents'] ?? undefined,
		'priceHighCents': json['priceHighCents'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'createInventoryItem': json['createInventoryItem'] ?? undefined,
		'inventoryQuantity': json['inventoryQuantity'] ?? undefined,
		'unitsPerListing': json['unitsPerListing'] ?? undefined,
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'chosenDimensions': !exists(json, 'chosenDimensions') ? undefined : CreateMeTemplateRequestDimensionsFromJSON(json['chosenDimensions']),
		'imageUrls': json['imageUrls'] ?? undefined,
		'category': !exists(json, 'category') ? undefined : CreateMeTemplateRequestCategoryPathFromJSON(json['category']),
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'upc': json['upc'] ?? undefined,
		'shippingPaidBy': json['shippingPaidBy'] ?? undefined,
		'handlingTimeDays': json['handlingTimeDays'] ?? undefined,
		'returnsAccepted': json['returnsAccepted'] ?? undefined,
		'returnWindowDays': json['returnWindowDays'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'itemSpecifics': json['itemSpecifics'] ?? undefined,
		'perPlatformOverrides': json['perPlatformOverrides'],
		'confidence': json['confidence'],
		'notes': json['notes'] ?? undefined,
		'sectionApplicability': !exists(json, 'sectionApplicability') ? undefined : CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityFromJSON(json['sectionApplicability']),
	};
}
export function CreateMagicScanSynthesizeResponsePayloadToJSON(value?: CreateMagicScanSynthesizeResponsePayload | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'brand': value.brand,
		'condition': value.condition,
		'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
		'color': value.color,
		'material': value.material,
		'size': value.size,
		'sizeSystem': value.sizeSystem,
		'weightOz': value.weightOz,
		'dimensions': CreateMeTemplateRequestDimensionsToJSON(value.dimensions),
		'priceCents': value.priceCents,
		'sellerNote': value.sellerNote,
		'priceLowCents': value.priceLowCents,
		'priceMedianCents': value.priceMedianCents,
		'priceHighCents': value.priceHighCents,
		'quantity': value.quantity,
		'createInventoryItem': value.createInventoryItem,
		'inventoryQuantity': value.inventoryQuantity,
		'unitsPerListing': value.unitsPerListing,
		'costBasisCents': value.costBasisCents,
		'chosenDimensions': CreateMeTemplateRequestDimensionsToJSON(value.chosenDimensions),
		'imageUrls': value.imageUrls,
		'category': CreateMeTemplateRequestCategoryPathToJSON(value.category),
		'department': value.department,
		'gender': value.gender,
		'style': value.style,
		'pattern': value.pattern,
		'itemType': value.itemType,
		'upc': value.upc,
		'shippingPaidBy': value.shippingPaidBy,
		'handlingTimeDays': value.handlingTimeDays,
		'returnsAccepted': value.returnsAccepted,
		'returnWindowDays': value.returnWindowDays,
		'tags': value.tags,
		'itemSpecifics': value.itemSpecifics,
		'perPlatformOverrides': value.perPlatformOverrides,
		'confidence': value.confidence,
		'notes': value.notes,
		'sectionApplicability': CreateMagicScanSynthesizeResponsePayloadSectionApplicabilityToJSON(value.sectionApplicability),
	};
}
