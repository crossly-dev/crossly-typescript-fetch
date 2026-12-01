import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemResponseGrading,
  CreateBulkBatchItemResponseGradingFromJSON,
  CreateBulkBatchItemResponseGradingFromJSONTyped,
  CreateBulkBatchItemResponseGradingToJSON,
} from '../bulk/CreateBulkBatchItemResponseGrading.ts';
import {
  ListListingsItemPricing,
  ListListingsItemPricingFromJSON,
  ListListingsItemPricingFromJSONTyped,
  ListListingsItemPricingToJSON,
} from './ListListingsItemPricing.ts';

export interface ListListingsItem {
  daysListed?: number | null;
  stale: boolean;
  aiMedia: boolean;
  aiMediaDetected: boolean;
  pricing: ListListingsItemPricing;
  id: string;
  brand?: string | null;
  name?: string | null;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  description?: string | null;
  status: string;
  currency?: string | null;
  storefrontId?: string | null;
  source: string;
  images?: Array<string> | null;
  sku?: string | null;
  quantity: number;
  quantityAvailable: number;
  condition?: string | null;
  size?: string | null;
  material?: string | null;
  style?: string | null;
  pattern?: string | null;
  department?: string | null;
  gender?: string | null;
  itemType?: string | null;
  sizeSystem?: string | null;
  color: Array<string>;
  videoUrl?: string | null;
  tags: Array<string>;
  gradeKey?: string | null;
  grading?: CreateBulkBatchItemResponseGrading | null;
  firstListedAt?: Date | null;
  priceFloorCents?: number | null;
  floorIsNet: boolean;
  weightLb?: string | null;
  weightOz?: string | null;
  dimensionLIn?: string | null;
  dimensionWIn?: string | null;
  dimensionHIn?: string | null;
  assigneeMemberId?: string | null;
  title?: string | null;
  descriptionHtml?: string | null;
  price?: string | null;
  aiMediaUrls: Array<string>;
  aiMediaDeclared: boolean;
  aiMediaDetectedUrls: Array<string>;
  isDigital: boolean;
  publishAt?: Date | null;
  scheduledPlatforms?: Array<string> | null;
  parentListingId?: string | null;
  groupKind?: ListListingsItemGroupKindEnum;
  isBundle: boolean;
  automationAssignedRuleIds: Array<string>;
  automationBlockedRuleIds: Array<string>;
  automationAssignedChainIds: Array<string>;
  automationBlockedChainIds: Array<string>;
  workflowBlockedIds: Array<string>;
  workflowAssignedIds: Array<string>;
  hsCode?: string | null;
  countryOfOrigin?: string | null;
  delistedAt?: Date | null;
  soldAt?: Date | null;
  ebayAttributesEnrichedAt?: Date | null;
  duplicateOfListingId?: string | null;
  duplicatedFromId?: string | null;
  clientDraftId?: string | null;
  attributedOauthAppId?: string | null;
  attributedGrantId?: string | null;
  quotaBucket?: string | null;
  lastPriceChangeAt?: Date | null;
  qualityScore?: number | null;
}

export enum ListListingsItemGroupKindEnum {
  Bundle = 'bundle',
  Variation = 'variation',
  Group = 'group'
}

export function ListListingsItemFromJSON(json: any): ListListingsItem {
  return ListListingsItemFromJSONTyped(json, false);
}

export function ListListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'daysListed': !exists(json, 'daysListed') ? undefined : json['daysListed'],
    'stale': json['stale'],
    'aiMedia': json['aiMedia'],
    'aiMediaDetected': json['aiMediaDetected'],
    'pricing': ListListingsItemPricingFromJSON(json['pricing']),
    'id': json['id'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'source': json['source'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': json['quantity'],
    'quantityAvailable': json['quantityAvailable'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'color': json['color'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'tags': json['tags'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
    'firstListedAt': !exists(json, 'firstListedAt') ? undefined : (json['firstListedAt'] === null ? null : new Date(json['firstListedAt'])),
    'priceFloorCents': !exists(json, 'priceFloorCents') ? undefined : json['priceFloorCents'],
    'floorIsNet': json['floorIsNet'],
    'weightLb': !exists(json, 'weightLb') ? undefined : json['weightLb'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionLIn': !exists(json, 'dimensionLIn') ? undefined : json['dimensionLIn'],
    'dimensionWIn': !exists(json, 'dimensionWIn') ? undefined : json['dimensionWIn'],
    'dimensionHIn': !exists(json, 'dimensionHIn') ? undefined : json['dimensionHIn'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'descriptionHtml': !exists(json, 'descriptionHtml') ? undefined : json['descriptionHtml'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'aiMediaUrls': json['aiMediaUrls'],
    'aiMediaDeclared': json['aiMediaDeclared'],
    'aiMediaDetectedUrls': json['aiMediaDetectedUrls'],
    'isDigital': json['isDigital'],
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
    'delistedAt': !exists(json, 'delistedAt') ? undefined : (json['delistedAt'] === null ? null : new Date(json['delistedAt'])),
    'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
    'ebayAttributesEnrichedAt': !exists(json, 'ebayAttributesEnrichedAt') ? undefined : (json['ebayAttributesEnrichedAt'] === null ? null : new Date(json['ebayAttributesEnrichedAt'])),
    'duplicateOfListingId': !exists(json, 'duplicateOfListingId') ? undefined : json['duplicateOfListingId'],
    'duplicatedFromId': !exists(json, 'duplicatedFromId') ? undefined : json['duplicatedFromId'],
    'clientDraftId': !exists(json, 'clientDraftId') ? undefined : json['clientDraftId'],
    'attributedOauthAppId': !exists(json, 'attributedOauthAppId') ? undefined : json['attributedOauthAppId'],
    'attributedGrantId': !exists(json, 'attributedGrantId') ? undefined : json['attributedGrantId'],
    'quotaBucket': !exists(json, 'quotaBucket') ? undefined : json['quotaBucket'],
    'lastPriceChangeAt': !exists(json, 'lastPriceChangeAt') ? undefined : (json['lastPriceChangeAt'] === null ? null : new Date(json['lastPriceChangeAt'])),
    'qualityScore': !exists(json, 'qualityScore') ? undefined : json['qualityScore'],
  };
}

export function ListListingsItemToJSON(value?: ListListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'daysListed': value.daysListed,
    'stale': value.stale,
    'aiMedia': value.aiMedia,
    'aiMediaDetected': value.aiMediaDetected,
    'pricing': ListListingsItemPricingToJSON(value.pricing),
    'id': value.id,
    'brand': value.brand,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'description': value.description,
    'status': value.status,
    'currency': value.currency,
    'storefrontId': value.storefrontId,
    'source': value.source,
    'images': value.images,
    'sku': value.sku,
    'quantity': value.quantity,
    'quantityAvailable': value.quantityAvailable,
    'condition': value.condition,
    'size': value.size,
    'material': value.material,
    'style': value.style,
    'pattern': value.pattern,
    'department': value.department,
    'gender': value.gender,
    'itemType': value.itemType,
    'sizeSystem': value.sizeSystem,
    'color': value.color,
    'videoUrl': value.videoUrl,
    'tags': value.tags,
    'gradeKey': value.gradeKey,
    'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
    'firstListedAt': value.firstListedAt === undefined ? undefined : (value.firstListedAt === null ? null : value.firstListedAt.toISOString()),
    'priceFloorCents': value.priceFloorCents,
    'floorIsNet': value.floorIsNet,
    'weightLb': value.weightLb,
    'weightOz': value.weightOz,
    'dimensionLIn': value.dimensionLIn,
    'dimensionWIn': value.dimensionWIn,
    'dimensionHIn': value.dimensionHIn,
    'assigneeMemberId': value.assigneeMemberId,
    'title': value.title,
    'descriptionHtml': value.descriptionHtml,
    'price': value.price,
    'aiMediaUrls': value.aiMediaUrls,
    'aiMediaDeclared': value.aiMediaDeclared,
    'aiMediaDetectedUrls': value.aiMediaDetectedUrls,
    'isDigital': value.isDigital,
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
    'delistedAt': value.delistedAt === undefined ? undefined : (value.delistedAt === null ? null : value.delistedAt.toISOString()),
    'soldAt': value.soldAt === undefined ? undefined : (value.soldAt === null ? null : value.soldAt.toISOString()),
    'ebayAttributesEnrichedAt': value.ebayAttributesEnrichedAt === undefined ? undefined : (value.ebayAttributesEnrichedAt === null ? null : value.ebayAttributesEnrichedAt.toISOString()),
    'duplicateOfListingId': value.duplicateOfListingId,
    'duplicatedFromId': value.duplicatedFromId,
    'clientDraftId': value.clientDraftId,
    'attributedOauthAppId': value.attributedOauthAppId,
    'attributedGrantId': value.attributedGrantId,
    'quotaBucket': value.quotaBucket,
    'lastPriceChangeAt': value.lastPriceChangeAt === undefined ? undefined : (value.lastPriceChangeAt === null ? null : value.lastPriceChangeAt.toISOString()),
    'qualityScore': value.qualityScore,
  };
}

