import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemResponseGrading,
  CreateBulkBatchItemResponseGradingFromJSON,
  CreateBulkBatchItemResponseGradingFromJSONTyped,
  CreateBulkBatchItemResponseGradingToJSON,
} from '../bulk/CreateBulkBatchItemResponseGrading.ts';

export interface CreateListingByIdResponseItems {
  effectiveTitle: string;
  effectivePrice?: string | null;
  effectiveDescription?: string | null;
  effectiveImages: Array<string>;
  effectiveBrand?: string | null;
  effectiveCondition?: string | null;
  effectiveSize?: string | null;
  effectiveSku?: string | null;
  effectiveColor: Array<string>;
  effectiveTags: Array<string>;
  platformListings: Array<{ [key: string]: any; }>;
  inventoryItemId?: string | null;
  id: string;
  userId: string;
  name?: string | null;
  title?: string | null;
  description?: string | null;
  descriptionHtml?: string | null;
  price?: string | null;
  /**
   * ISO display currency for `price` (GBP for a UK-eBay store). NULL = USD.
   */
  currency?: string | null;
  images?: Array<string> | null;
  /**
   * Optional single product video (R2/CDN URL). Shown on the Crossly buyer page.
   */
  videoUrl?: string | null;
  /**
   * URLs among images/videoUrl that a generative model made (0495). The shop's
   * AI tag fires while any of them is still on the listing.
   */
  aiMediaUrls: Array<string>;
  /**
   * Seller's own declaration that the listing uses AI images/video (0495).
   */
  aiMediaDeclared: boolean;
  /**
   * Images Crossly's AI-image detector flagged (0507; ai_media_detections,
   * kept in step by services/ai-images/detected.ts). Never client-written.
   */
  aiMediaDetectedUrls: Array<string>;
  status: string;
  condition?: string | null;
  /**
   * Third-party grading, when the item is slabbed. Migration 0277.
   * 
   * Separate from `condition` on purpose and never derived from it: a grade
   * is a claim about what a GRADING COMPANY certified, and inferring "PSA 10"
   * from a coarse condition would be a false authenticity claim. It is also
   * never filled from our own AI estimate (`bulk_market_items.grade`), which
   * carries an explicit "not a professional grade" disclaimer.
   * 
   * `gradeKey` is the canonical form from `gradeKey()` in
   * shared/constants/graders.ts; `grading` holds the full GradingInfo
   * including the cert number and whether a cert lookup verified it.
   */
  gradeKey?: string | null;
  grading?: CreateBulkBatchItemResponseGrading | null;
  brand?: string | null;
  size?: string | null;
  /**
   * Migration 0179 — see the matching fields on inventory_items above.
   */
  material?: string | null;
  style?: string | null;
  pattern?: string | null;
  department?: string | null;
  gender?: string | null;
  itemType?: string | null;
  sizeSystem?: string | null;
  color: Array<string>;
  tags: Array<string>;
  sku?: string | null;
  /**
   * Physical good (false, the default) or digital one. Migration 0314.
   * 
   * The discriminator the whole physical/digital boundary is evaluated
   * against: physical items are CBX/cash only and NEVER reach the COSM
   * auction house, digital items may use either rail. Before this the
   * rule existed only as prose — nothing in schema/ could ask whether an
   * item was physical, so `docs/METAVERSE-ECONOMY-PLAN.md` §1 was
   * unenforceable by construction.
   * 
   * Why it is a fact about the LISTING: a listing is what gets sold
   * (`crossly_auctions` keys on a platform listing, the shop cart sells
   * listings), while inventory is what is owned, and the two are M:N —
   * so an inventory-side flag could not answer "is this sale digital"
   * for a multi-item listing, nor at all for the listings that have no
   * inventory row (external-sale stubs, bundle parents).
   * 
   * Why the default is false: fail closed. A row nobody classified is
   * barred from the auction house rather than admitted to it.
   * 
   * `scripts/check-auction-physical.mjs` (in `pnpm typecheck`) fails the
   * build on any code path that can carry a listing into COSM's
   * cosmetics/auction tables without gating on this column. Migration
   * 0314 also adds UNIQUE (id, is_digital) so a future COSM-side table
   * can make the refusal a composite FK rather than a convention.
   */
  isDigital: boolean;
  quantity: number;
  quantityAvailable: number;
  weightLb?: string | null;
  weightOz?: string | null;
  dimensionLIn?: string | null;
  dimensionWIn?: string | null;
  dimensionHIn?: string | null;
  /**
   * Scheduled go-live time. When set on a draft, the listing-scheduler
   * worker waits until this passes then dispatches the crosspost to
   * scheduledPlatforms and flips status from 'draft' to 'active'.
   */
  publishAt?: Date | null;
  /**
   * Which platforms to publish to when publishAt fires. JSON array of
   * platform ids. Null/empty = scheduler skips (listing won't auto-
   * publish, even after publishAt — gives the seller an escape hatch).
   */
  scheduledPlatforms?: Array<string> | null;
  /**
   * Parent listing when this row is a CHILD in a listing chain. Null =
   * standalone. What being a child means depends on the parent's
   * `groupKind` — see it.
   */
  parentListingId?: string | null;
  /**
   * What kind of chain this listing is the PARENT of. Null = not a parent.
   * 
   * `parentListingId` alone models "N listings chained under one" and that
   * shape is not bundle-specific — three features want it, differing only
   * in what happens when something sells:
   * 
   *   'bundle'     buy the whole thing as one unit. Children never publish
   *                on their own; the parent is what goes to marketplaces;
   *                selling the parent marks every child sold.
   *   'variation'  buy one of N (sizes, card conditions, vinyl pressings).
   *                Children DO publish — individually on single-axis
   *                platforms like Depop/Poshmark, as one group on
   *                eBay/Shopify/Etsy. Selling one child must NOT touch its
   *                siblings.
   *   'group'      buy N of these together under a purchase rule ("three
   *                $1 cards, or pair it with something") so shipping does
   *                not eat the margin.
   * 
   * A boolean could not express three, and the dangerous direction is
   * specific: `sale/detect/bundle-cascade.ts` reading `isBundle` on a
   * variation parent would mark every other size sold when one size sold.
   * That is why the cascade gates on this column, not on isBundle.
   * 
   * Chains are depth-1, enforced by a DB trigger (migration 0238) — every
   * consumer assumes two levels and discovering otherwise inside the sale
   * cascade costs a wrongly-delisted inventory.
   */
  groupKind?: CreateListingByIdResponseItemsGroupKindEnum;
  isBundle: boolean;
  /**
   * Per-listing automation overrides. See migration 0098.
   * 
   *  automationAssignedRuleIds  — force-include for these rules
   *  automationBlockedRuleIds   — exempt from these rules
   *  automationAssignedChainIds — force-include for these workflow chains
   *  automationBlockedChainIds  — exempt from these workflow chains
   */
  automationAssignedRuleIds: Array<string>;
  automationBlockedRuleIds: Array<string>;
  automationAssignedChainIds: Array<string>;
  automationBlockedChainIds: Array<string>;
  /**
   * Per-listing workflow overrides (migration 1099, docs/WORKFLOWS.md §10): the automation_* rule/chain ids
   * above map here on conversion; `find.listings` and listing action nodes honour them.
   * 
   *  workflowBlockedIds  — workflows (workflows.id) this listing is exempt from
   *  workflowAssignedIds — workflows this listing is force-included in
   */
  workflowBlockedIds: Array<string>;
  workflowAssignedIds: Array<string>;
  /**
   * Harmonised System customs code — international shipping declarations.
   */
  hsCode?: string | null;
  /**
   * Customs country of origin. Distinct from the seller's location.
   */
  countryOfOrigin?: string | null;
  /**
   * Never let a repricing rule go below this. On the ITEM because it is a
   * fact about the thing owned, not about any one rule — "this jacket never
   * goes below $45" should apply to every rule, and before this it was
   * expressible only as one rule per jacket. Listings inherit when null.
   */
  priceFloorCents?: number | null;
  /**
   * When true the floor is a TAKE-HOME target, converted to a per-platform
   * gross at reprice time. A gross floor is four different promises across
   * four platforms; this is the one number a seller actually cares about.
   */
  floorIsNet: boolean;
  delistedAt?: Date | null;
  soldAt?: Date | null;
  /**
   * When the eBay per-item attribute back-fill (GetItem → condition/
   * category/item-specifics/…) last RAN for this listing — set whether or
   * not it found anything, so the background enrichment pass
   * (services/import-listings/ebay-attribute-enrich.ts) terminates and
   * resumes cleanly: it only picks up eBay listings where this is null.
   * The bulk import leaves it null (it only reads GetMyeBaySelling, which
   * carries none of those fields); null on a non-eBay listing is just
   * "n/a". See quota.ts for why this is decoupled from the import.
   */
  ebayAttributesEnrichedAt?: Date | null;
  /**
   * Mirrors inventory_items.source. 'manual' for every seller-created
   * listing; external-stub.ts sets 'external_sale' on the synthetic
   * listing it fabricates for a sale detected on a platform id Crossly
   * never listed — those rows have no real photos/description of their
   * own (everything is lifted from the platform's sale payload) and are
   * otherwise indistinguishable from a real listing in the UI.
   */
  source: string;
  /**
   * Set when import's bin-packing (see _import-one.ts) created THIS
   * listing to hold a same-platform straggler it couldn't fit onto an
   * existing candidate listing for the same physical item — points at
   * the primary/first candidate. Purely informational: this listing
   * is a real, independently listable/delistable row, not a shadow.
   * Null for every ordinarily-created listing.
   */
  duplicateOfListingId?: string | null;
  /**
   * The listing this draft was copied from (Duplicate / List similar, migration 1700; api-listings
   * services/listings/duplicate.ts). Informational, not FK'd: the copy is a fully independent listing and the
   * original may be deleted. Null for every listing that was not made as a copy.
   */
  duplicatedFromId?: string | null;
  /**
   * UUID minted on a seller's machine for a draft written offline.
   * 
   * The idempotency key for desktop sync. The failure it guards is a POST
   * that succeeds server-side whose reply is lost — the client cannot tell
   * that from a failure, retries, and one item becomes two live listings
   * against one piece of stock. Unique per user (partial index, migration
   * 0268); null for every listing that did not come from an offline draft.
   */
  clientDraftId?: string | null;
  /**
   * The third-party OAuth app that created this listing (via its access
   * token), if any — the anchor for developer revenue-share: the app that
   * created the item earns a cut of its sales. Stamped once at create time
   * (first writer wins, never overwritten); null for the web app, a PAT, or
   * anything first-party. `attributedGrantId` pins the specific install whose
   * agreed terms apply. See services/developer-earnings/.
   */
  attributedOauthAppId?: string | null;
  attributedGrantId?: string | null;
  /**
   * Which quota this listing is counted in (migration 1064): 'app_allowance' = the
   * attributed app's per-seller allowance (services/app-allowance/), 'plan' = the
   * seller's plan, null = created before allowances / by no app (plan rules).
   * Stays 'app_allowance' after an unlink (grandfathered, no longer counted).
   */
  quotaBucket?: string | null;
  /**
   * The store this listing belongs to (STORE-SCOPE-PLAN D7, migration 1342): stamped at write time from the
   * request store, the connection's home store or the default store. NULL = not stamped yet, which belongs to
   * the owner's DEFAULT store (services/storefronts/scope.ts inStore) until backfill-store-usage.ts stamps it.
   * Hot table: nullable, no default; the index is built CONCURRENTLY in 1343.
   */
  storefrontId?: string | null;
  /**
   * The teammate this listing (or draft) is assigned to (team_members.id, migration 1613); NULL = unassigned. Written only
   * through the work-assignment service (api-orders services/work-assignment). Hot table: nullable, no default;
   * the partial index is built CONCURRENTLY in 1613.
   */
  assigneeMemberId?: string | null;
  /**
   * When the listing first went live (migration 1696): stamped by the listings_age_quality_stamp trigger on the
   * first write that leaves it 'active', never cleared (a relist keeps the age). NULL = never listed. Days listed
   * (GET /listings sortBy=days_listed, listedDaysMin/Max, the stale badge) counts from here.
   */
  firstListedAt?: Date | null;
  /**
   * When `price` last changed (1696, same trigger). NULL = never changed: readers fall back to firstListedAt.
   */
  lastPriceChangeAt?: Date | null;
  /**
   * scoreListing() stored (1696) so the health sort is an ORDER BY. NULL = not scored yet: the trigger nulls it
   * when a field the score reads changes; api-commerce-core services/listing-quality/stored-score.ts fills it.
   */
  qualityScore?: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export enum CreateListingByIdResponseItemsGroupKindEnum {
  Bundle = 'bundle',
  Variation = 'variation',
  Group = 'group'
}

export function CreateListingByIdResponseItemsFromJSON(json: any): CreateListingByIdResponseItems {
  return CreateListingByIdResponseItemsFromJSONTyped(json, false);
}

export function CreateListingByIdResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingByIdResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'effectiveTitle': json['effectiveTitle'],
    'effectivePrice': !exists(json, 'effectivePrice') ? undefined : json['effectivePrice'],
    'effectiveDescription': !exists(json, 'effectiveDescription') ? undefined : json['effectiveDescription'],
    'effectiveImages': json['effectiveImages'],
    'effectiveBrand': !exists(json, 'effectiveBrand') ? undefined : json['effectiveBrand'],
    'effectiveCondition': !exists(json, 'effectiveCondition') ? undefined : json['effectiveCondition'],
    'effectiveSize': !exists(json, 'effectiveSize') ? undefined : json['effectiveSize'],
    'effectiveSku': !exists(json, 'effectiveSku') ? undefined : json['effectiveSku'],
    'effectiveColor': json['effectiveColor'],
    'effectiveTags': json['effectiveTags'],
    'platformListings': json['platformListings'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'id': json['id'],
    'userId': json['userId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'descriptionHtml': !exists(json, 'descriptionHtml') ? undefined : json['descriptionHtml'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'aiMediaUrls': json['aiMediaUrls'],
    'aiMediaDeclared': json['aiMediaDeclared'],
    'aiMediaDetectedUrls': json['aiMediaDetectedUrls'],
    'status': json['status'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'color': json['color'],
    'tags': json['tags'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'isDigital': json['isDigital'],
    'quantity': json['quantity'],
    'quantityAvailable': json['quantityAvailable'],
    'weightLb': !exists(json, 'weightLb') ? undefined : json['weightLb'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionLIn': !exists(json, 'dimensionLIn') ? undefined : json['dimensionLIn'],
    'dimensionWIn': !exists(json, 'dimensionWIn') ? undefined : json['dimensionWIn'],
    'dimensionHIn': !exists(json, 'dimensionHIn') ? undefined : json['dimensionHIn'],
    'publishAt': !exists(json, 'publishAt') ? undefined : (json['publishAt'] === null ? null : new Date(json['publishAt'])),
    'scheduledPlatforms': !exists(json, 'scheduledPlatforms') ? undefined : json['scheduledPlatforms'],
    'parentListingId': !exists(json, 'parentListingId') ? undefined : json['parentListingId'],
    'groupKind': !exists(json, 'groupKind') ? undefined : json['groupKind'],
    'isBundle': json['isBundle'],
    'automationAssignedRuleIds': json['automationAssignedRuleIds'],
    'automationBlockedRuleIds': json['automationBlockedRuleIds'],
    'automationAssignedChainIds': json['automationAssignedChainIds'],
    'automationBlockedChainIds': json['automationBlockedChainIds'],
    'workflowBlockedIds': json['workflowBlockedIds'],
    'workflowAssignedIds': json['workflowAssignedIds'],
    'hsCode': !exists(json, 'hsCode') ? undefined : json['hsCode'],
    'countryOfOrigin': !exists(json, 'countryOfOrigin') ? undefined : json['countryOfOrigin'],
    'priceFloorCents': !exists(json, 'priceFloorCents') ? undefined : json['priceFloorCents'],
    'floorIsNet': json['floorIsNet'],
    'delistedAt': !exists(json, 'delistedAt') ? undefined : (json['delistedAt'] === null ? null : new Date(json['delistedAt'])),
    'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
    'ebayAttributesEnrichedAt': !exists(json, 'ebayAttributesEnrichedAt') ? undefined : (json['ebayAttributesEnrichedAt'] === null ? null : new Date(json['ebayAttributesEnrichedAt'])),
    'source': json['source'],
    'duplicateOfListingId': !exists(json, 'duplicateOfListingId') ? undefined : json['duplicateOfListingId'],
    'duplicatedFromId': !exists(json, 'duplicatedFromId') ? undefined : json['duplicatedFromId'],
    'clientDraftId': !exists(json, 'clientDraftId') ? undefined : json['clientDraftId'],
    'attributedOauthAppId': !exists(json, 'attributedOauthAppId') ? undefined : json['attributedOauthAppId'],
    'attributedGrantId': !exists(json, 'attributedGrantId') ? undefined : json['attributedGrantId'],
    'quotaBucket': !exists(json, 'quotaBucket') ? undefined : json['quotaBucket'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'firstListedAt': !exists(json, 'firstListedAt') ? undefined : (json['firstListedAt'] === null ? null : new Date(json['firstListedAt'])),
    'lastPriceChangeAt': !exists(json, 'lastPriceChangeAt') ? undefined : (json['lastPriceChangeAt'] === null ? null : new Date(json['lastPriceChangeAt'])),
    'qualityScore': !exists(json, 'qualityScore') ? undefined : json['qualityScore'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function CreateListingByIdResponseItemsToJSON(value?: CreateListingByIdResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'effectiveTitle': value.effectiveTitle,
    'effectivePrice': value.effectivePrice,
    'effectiveDescription': value.effectiveDescription,
    'effectiveImages': value.effectiveImages,
    'effectiveBrand': value.effectiveBrand,
    'effectiveCondition': value.effectiveCondition,
    'effectiveSize': value.effectiveSize,
    'effectiveSku': value.effectiveSku,
    'effectiveColor': value.effectiveColor,
    'effectiveTags': value.effectiveTags,
    'platformListings': value.platformListings,
    'inventoryItemId': value.inventoryItemId,
    'id': value.id,
    'userId': value.userId,
    'name': value.name,
    'title': value.title,
    'description': value.description,
    'descriptionHtml': value.descriptionHtml,
    'price': value.price,
    'currency': value.currency,
    'images': value.images,
    'videoUrl': value.videoUrl,
    'aiMediaUrls': value.aiMediaUrls,
    'aiMediaDeclared': value.aiMediaDeclared,
    'aiMediaDetectedUrls': value.aiMediaDetectedUrls,
    'status': value.status,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
    'brand': value.brand,
    'size': value.size,
    'material': value.material,
    'style': value.style,
    'pattern': value.pattern,
    'department': value.department,
    'gender': value.gender,
    'itemType': value.itemType,
    'sizeSystem': value.sizeSystem,
    'color': value.color,
    'tags': value.tags,
    'sku': value.sku,
    'isDigital': value.isDigital,
    'quantity': value.quantity,
    'quantityAvailable': value.quantityAvailable,
    'weightLb': value.weightLb,
    'weightOz': value.weightOz,
    'dimensionLIn': value.dimensionLIn,
    'dimensionWIn': value.dimensionWIn,
    'dimensionHIn': value.dimensionHIn,
    'publishAt': value.publishAt === undefined ? undefined : (value.publishAt === null ? null : value.publishAt.toISOString()),
    'scheduledPlatforms': value.scheduledPlatforms,
    'parentListingId': value.parentListingId,
    'groupKind': value.groupKind,
    'isBundle': value.isBundle,
    'automationAssignedRuleIds': value.automationAssignedRuleIds,
    'automationBlockedRuleIds': value.automationBlockedRuleIds,
    'automationAssignedChainIds': value.automationAssignedChainIds,
    'automationBlockedChainIds': value.automationBlockedChainIds,
    'workflowBlockedIds': value.workflowBlockedIds,
    'workflowAssignedIds': value.workflowAssignedIds,
    'hsCode': value.hsCode,
    'countryOfOrigin': value.countryOfOrigin,
    'priceFloorCents': value.priceFloorCents,
    'floorIsNet': value.floorIsNet,
    'delistedAt': value.delistedAt === undefined ? undefined : (value.delistedAt === null ? null : value.delistedAt.toISOString()),
    'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
    'ebayAttributesEnrichedAt': value.ebayAttributesEnrichedAt === undefined ? undefined : (value.ebayAttributesEnrichedAt === null ? null : value.ebayAttributesEnrichedAt.toISOString()),
    'source': value.source,
    'duplicateOfListingId': value.duplicateOfListingId,
    'duplicatedFromId': value.duplicatedFromId,
    'clientDraftId': value.clientDraftId,
    'attributedOauthAppId': value.attributedOauthAppId,
    'attributedGrantId': value.attributedGrantId,
    'quotaBucket': value.quotaBucket,
    'storefrontId': value.storefrontId,
    'assigneeMemberId': value.assigneeMemberId,
    'firstListedAt': value.firstListedAt === undefined ? undefined : (value.firstListedAt === null ? null : value.firstListedAt.toISOString()),
    'lastPriceChangeAt': value.lastPriceChangeAt === undefined ? undefined : (value.lastPriceChangeAt === null ? null : value.lastPriceChangeAt.toISOString()),
    'qualityScore': value.qualityScore,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

