import { exists } from '../../runtime.ts';
import { CreateBulkBatchItemResponseGrading, CreateBulkBatchItemResponseGradingFromJSON, CreateBulkBatchItemResponseGradingToJSON } from '../bulk/CreateBulkBatchItemResponseGrading.ts';
import { ListInventoryItemSupplier, ListInventoryItemSupplierFromJSON, ListInventoryItemSupplierToJSON } from './ListInventoryItemSupplier.ts';
import { MainSub, MainSubFromJSON, MainSubToJSON } from '../common/MainSub.ts';
export interface ListInventoryItem {
	id: string;
	brand?: string | null;
	createdAt: Date;
	updatedAt: Date;
	userId: string;
	status: string;
	notes?: string | null;
	storefrontId?: string | null;
	source: string;
	images: Array<string>;
	sku?: string | null;
	quantity: number;
	quantityAvailable: number;
	quantityReserved: number;
	wholesaleReserve: number;
	quantitySold: number;
	originalPrice?: string | null;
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
	defaultTitle: string;
	videoUrl?: string | null;
	provenanceReceiptId?: string | null;
	tags: Array<string>;
	labels: Array<string>;
	customLabel?: string | null;
	warehouseLocation?: string | null;
	storageBin?: string | null;
	storageNote?: string | null;
	locationId?: string | null;
	marketSkuId?: string | null;
	marketVariantId?: string | null;
	gradeKey?: string | null;
	vaultSellFrom?: ListInventoryItemVaultSellFromEnum;
	grading?: CreateBulkBatchItemResponseGrading | null;
	firstListedAt?: Date | null;
	includeTaxInLanded: boolean;
	costBasisCents?: number | null;
	supplier?: ListInventoryItemSupplier | null;
	priceFloorCents?: number | null;
	floorIsNet: boolean;
	reorderPoint?: number | null;
	parLevel?: number | null;
	preferredSupplier?: string | null;
	reorderAlertedAt?: Date | null;
	isKit: boolean;
	acquiredAt?: Date | null;
	acquiredSource?: string | null;
	weightLb?: string | null;
	weightOz?: string | null;
	dimensionLIn?: string | null;
	dimensionWIn?: string | null;
	dimensionHIn?: string | null;
	parcelSource?: string | null;
	allowanceAppId?: string | null;
	assigneeMemberId?: string | null;
	consignorId?: string | null;
	category?: MainSub | null;
}
export enum ListInventoryItemVaultSellFromEnum {
	VaultFirst = 'vault_first',
	WarehouseFirst = 'warehouse_first',
	Cheapest = 'cheapest'
}
export function ListInventoryItemFromJSON(json: any): ListInventoryItem {
	return ListInventoryItemFromJSONTyped(json, false);
}
export function ListInventoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'brand': json['brand'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'status': json['status'],
		'notes': json['notes'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'source': json['source'],
		'images': json['images'],
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'],
		'quantityAvailable': json['quantityAvailable'],
		'quantityReserved': json['quantityReserved'],
		'wholesaleReserve': json['wholesaleReserve'],
		'quantitySold': json['quantitySold'],
		'originalPrice': json['originalPrice'] ?? undefined,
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
		'defaultTitle': json['defaultTitle'],
		'videoUrl': json['videoUrl'] ?? undefined,
		'provenanceReceiptId': json['provenanceReceiptId'] ?? undefined,
		'tags': json['tags'],
		'labels': json['labels'],
		'customLabel': json['customLabel'] ?? undefined,
		'warehouseLocation': json['warehouseLocation'] ?? undefined,
		'storageBin': json['storageBin'] ?? undefined,
		'storageNote': json['storageNote'] ?? undefined,
		'locationId': json['locationId'] ?? undefined,
		'marketSkuId': json['marketSkuId'] ?? undefined,
		'marketVariantId': json['marketVariantId'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
		'vaultSellFrom': json['vaultSellFrom'] ?? undefined,
		'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
		'firstListedAt': !exists(json, 'firstListedAt') ? undefined : (json['firstListedAt'] === null ? null : new Date(json['firstListedAt'])),
		'includeTaxInLanded': json['includeTaxInLanded'],
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'supplier': !exists(json, 'supplier') ? undefined : ListInventoryItemSupplierFromJSON(json['supplier']),
		'priceFloorCents': json['priceFloorCents'] ?? undefined,
		'floorIsNet': json['floorIsNet'],
		'reorderPoint': json['reorderPoint'] ?? undefined,
		'parLevel': json['parLevel'] ?? undefined,
		'preferredSupplier': json['preferredSupplier'] ?? undefined,
		'reorderAlertedAt': !exists(json, 'reorderAlertedAt') ? undefined : (json['reorderAlertedAt'] === null ? null : new Date(json['reorderAlertedAt'])),
		'isKit': json['isKit'],
		'acquiredAt': !exists(json, 'acquiredAt') ? undefined : (json['acquiredAt'] === null ? null : new Date(json['acquiredAt'])),
		'acquiredSource': json['acquiredSource'] ?? undefined,
		'weightLb': json['weightLb'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'dimensionLIn': json['dimensionLIn'] ?? undefined,
		'dimensionWIn': json['dimensionWIn'] ?? undefined,
		'dimensionHIn': json['dimensionHIn'] ?? undefined,
		'parcelSource': json['parcelSource'] ?? undefined,
		'allowanceAppId': json['allowanceAppId'] ?? undefined,
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
		'consignorId': json['consignorId'] ?? undefined,
		'category': !exists(json, 'category') ? undefined : MainSubFromJSON(json['category']),
	};
}
export function ListInventoryItemToJSON(value?: ListInventoryItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'brand': value.brand,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'notes': value.notes,
		'storefrontId': value.storefrontId,
		'source': value.source,
		'images': value.images,
		'sku': value.sku,
		'quantity': value.quantity,
		'quantityAvailable': value.quantityAvailable,
		'quantityReserved': value.quantityReserved,
		'wholesaleReserve': value.wholesaleReserve,
		'quantitySold': value.quantitySold,
		'originalPrice': value.originalPrice,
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
		'defaultTitle': value.defaultTitle,
		'videoUrl': value.videoUrl,
		'provenanceReceiptId': value.provenanceReceiptId,
		'tags': value.tags,
		'labels': value.labels,
		'customLabel': value.customLabel,
		'warehouseLocation': value.warehouseLocation,
		'storageBin': value.storageBin,
		'storageNote': value.storageNote,
		'locationId': value.locationId,
		'marketSkuId': value.marketSkuId,
		'marketVariantId': value.marketVariantId,
		'gradeKey': value.gradeKey,
		'vaultSellFrom': value.vaultSellFrom,
		'grading': CreateBulkBatchItemResponseGradingToJSON(value.grading),
		'firstListedAt': value.firstListedAt === undefined ? undefined : (value.firstListedAt === null ? null : value.firstListedAt.toISOString()),
		'includeTaxInLanded': value.includeTaxInLanded,
		'costBasisCents': value.costBasisCents,
		'supplier': ListInventoryItemSupplierToJSON(value.supplier),
		'priceFloorCents': value.priceFloorCents,
		'floorIsNet': value.floorIsNet,
		'reorderPoint': value.reorderPoint,
		'parLevel': value.parLevel,
		'preferredSupplier': value.preferredSupplier,
		'reorderAlertedAt': value.reorderAlertedAt === undefined ? undefined : (value.reorderAlertedAt === null ? null : value.reorderAlertedAt.toISOString()),
		'isKit': value.isKit,
		'acquiredAt': value.acquiredAt === undefined ? undefined : (value.acquiredAt === null ? null : value.acquiredAt.toISOString()),
		'acquiredSource': value.acquiredSource,
		'weightLb': value.weightLb,
		'weightOz': value.weightOz,
		'dimensionLIn': value.dimensionLIn,
		'dimensionWIn': value.dimensionWIn,
		'dimensionHIn': value.dimensionHIn,
		'parcelSource': value.parcelSource,
		'allowanceAppId': value.allowanceAppId,
		'assigneeMemberId': value.assigneeMemberId,
		'consignorId': value.consignorId,
		'category': MainSubToJSON(value.category),
	};
}
