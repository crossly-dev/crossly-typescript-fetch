import { exists } from '../../runtime.ts';
import { CreateBulkBatchItemResponseGrading, CreateBulkBatchItemResponseGradingFromJSON, CreateBulkBatchItemResponseGradingToJSON } from '../bulk/CreateBulkBatchItemResponseGrading.ts';
import { GetListingResponsePlatformListings, GetListingResponsePlatformListingsFromJSON, GetListingResponsePlatformListingsToJSON } from './GetListingResponsePlatformListings.ts';
export interface GetListingResponse {
	aiMedia: boolean;
	aiMediaDetected: boolean;
	platformListings: Array<GetListingResponsePlatformListings>;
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
	groupKind?: GetListingResponseGroupKindEnum;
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
export enum GetListingResponseGroupKindEnum {
	Bundle = 'bundle',
	Variation = 'variation',
	Group = 'group'
}
export function GetListingResponseFromJSON(json: any): GetListingResponse {
	return GetListingResponseFromJSONTyped(json, false);
}
export function GetListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingResponse {
	if (json == null) return json;
	return {
		'aiMedia': json['aiMedia'],
		'aiMediaDetected': json['aiMediaDetected'],
		'platformListings': ((json['platformListings'] as Array<any>).map(GetListingResponsePlatformListingsFromJSON)),
		'id': json['id'],
		'brand': json['brand'] ?? undefined,
		'name': json['name'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'description': json['description'] ?? undefined,
		'status': json['status'],
		'currency': json['currency'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'source': json['source'],
		'images': json['images'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'],
		'quantityAvailable': json['quantityAvailable'],
		'condition': json['condition'] ?? undefined,
		'size': json['size'] ?? undefined,
		'material': json['material'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'color': json['color'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'tags': json['tags'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
		'firstListedAt': !exists(json, 'firstListedAt') ? undefined : (json['firstListedAt'] === null ? null : new Date(json['firstListedAt'])),
		'priceFloorCents': json['priceFloorCents'] ?? undefined,
		'floorIsNet': json['floorIsNet'],
		'weightLb': json['weightLb'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'dimensionLIn': json['dimensionLIn'] ?? undefined,
		'dimensionWIn': json['dimensionWIn'] ?? undefined,
		'dimensionHIn': json['dimensionHIn'] ?? undefined,
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'descriptionHtml': json['descriptionHtml'] ?? undefined,
		'price': json['price'] ?? undefined,
		'aiMediaUrls': json['aiMediaUrls'],
		'aiMediaDeclared': json['aiMediaDeclared'],
		'aiMediaDetectedUrls': json['aiMediaDetectedUrls'],
		'isDigital': json['isDigital'],
		'publishAt': !exists(json, 'publishAt') ? undefined : (json['publishAt'] === null ? null : new Date(json['publishAt'])),
		'scheduledPlatforms': json['scheduledPlatforms'] ?? undefined,
		'parentListingId': json['parentListingId'] ?? undefined,
		'groupKind': json['groupKind'] ?? undefined,
		'isBundle': json['isBundle'],
		'automationAssignedRuleIds': json['automationAssignedRuleIds'],
		'automationBlockedRuleIds': json['automationBlockedRuleIds'],
		'automationAssignedChainIds': json['automationAssignedChainIds'],
		'automationBlockedChainIds': json['automationBlockedChainIds'],
		'workflowBlockedIds': json['workflowBlockedIds'],
		'workflowAssignedIds': json['workflowAssignedIds'],
		'hsCode': json['hsCode'] ?? undefined,
		'countryOfOrigin': json['countryOfOrigin'] ?? undefined,
		'delistedAt': !exists(json, 'delistedAt') ? undefined : (json['delistedAt'] === null ? null : new Date(json['delistedAt'])),
		'soldAt': !exists(json, 'soldAt') ? undefined : (json['soldAt'] === null ? null : new Date(json['soldAt'])),
		'ebayAttributesEnrichedAt': !exists(json, 'ebayAttributesEnrichedAt') ? undefined : (json['ebayAttributesEnrichedAt'] === null ? null : new Date(json['ebayAttributesEnrichedAt'])),
		'duplicateOfListingId': json['duplicateOfListingId'] ?? undefined,
		'duplicatedFromId': json['duplicatedFromId'] ?? undefined,
		'clientDraftId': json['clientDraftId'] ?? undefined,
		'attributedOauthAppId': json['attributedOauthAppId'] ?? undefined,
		'attributedGrantId': json['attributedGrantId'] ?? undefined,
		'quotaBucket': json['quotaBucket'] ?? undefined,
		'lastPriceChangeAt': !exists(json, 'lastPriceChangeAt') ? undefined : (json['lastPriceChangeAt'] === null ? null : new Date(json['lastPriceChangeAt'])),
		'qualityScore': json['qualityScore'] ?? undefined,
	};
}
export function GetListingResponseToJSON(value?: GetListingResponse | null): any {
	if (value == null) return value;
	return {
		'aiMedia': value.aiMedia,
		'aiMediaDetected': value.aiMediaDetected,
		'platformListings': ((value.platformListings as Array<any>).map(GetListingResponsePlatformListingsToJSON)),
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
