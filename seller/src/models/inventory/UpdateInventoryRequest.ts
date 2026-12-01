import { exists } from '../../runtime.ts';
import { CreateInventoryRequestCategory, CreateInventoryRequestCategoryFromJSON, CreateInventoryRequestCategoryToJSON } from './CreateInventoryRequestCategory.ts';
import { CreateInventoryRequestSupplier, CreateInventoryRequestSupplierFromJSON, CreateInventoryRequestSupplierToJSON } from './CreateInventoryRequestSupplier.ts';
export interface UpdateInventoryRequest {
	defaultTitle?: string;
	originalPrice?: any | null;
	brand?: string;
	size?: string;
	material?: string;
	style?: string;
	pattern?: string;
	department?: string;
	gender?: string;
	itemType?: string;
	sizeSystem?: string;
	condition?: string;
	color?: Array<string>;
	category?: CreateInventoryRequestCategory;
	tags?: Array<string>;
	labels?: Array<string>;
	sku?: string;
	quantity?: number;
	images?: Array<string>;
	videoUrl?: string | null;
	notes?: string;
	/** Where it sits: a free-text location, and the bin / shelf (0242). */
	warehouseLocation?: string;
	storageBin?: string;
	storageNote?: string;
	weightLb?: number;
	weightOz?: number;
	dimensionLIn?: number;
	dimensionWIn?: number;
	dimensionHIn?: number;
	/** What one unit costs you, in cents (the supplier's price): net profit's cost of goods. */
	costBasisCents?: number | null;
	supplier?: CreateInventoryRequestSupplier | null;
	/**
	 * Reorder point ("Reorder at"): due a restock once available stock is at or below it; on.inventory.low_stock
	 * fires once per crossing. Par level ("Restock to"): the suggested order is par minus available. null clears.
	 */
	reorderPoint?: number | null;
	parLevel?: number | null;
	/** Who the seller reorders from (free text; not `supplier`, the dropship source). */
	preferredSupplier?: string | null;
}
export function UpdateInventoryRequestFromJSON(json: any): UpdateInventoryRequest {
	return UpdateInventoryRequestFromJSONTyped(json, false);
}
export function UpdateInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryRequest {
	if (json == null) return json;
	return {
		'defaultTitle': json['defaultTitle'] ?? undefined,
		'originalPrice': json['originalPrice'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'material': json['material'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'color': json['color'] ?? undefined,
		'category': !exists(json, 'category') ? undefined : CreateInventoryRequestCategoryFromJSON(json['category']),
		'tags': json['tags'] ?? undefined,
		'labels': json['labels'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'images': json['images'] ?? undefined,
		'videoUrl': json['videoUrl'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'warehouseLocation': json['warehouseLocation'] ?? undefined,
		'storageBin': json['storageBin'] ?? undefined,
		'storageNote': json['storageNote'] ?? undefined,
		'weightLb': json['weightLb'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'dimensionLIn': json['dimensionLIn'] ?? undefined,
		'dimensionWIn': json['dimensionWIn'] ?? undefined,
		'dimensionHIn': json['dimensionHIn'] ?? undefined,
		'costBasisCents': json['costBasisCents'] ?? undefined,
		'supplier': !exists(json, 'supplier') ? undefined : CreateInventoryRequestSupplierFromJSON(json['supplier']),
		'reorderPoint': json['reorderPoint'] ?? undefined,
		'parLevel': json['parLevel'] ?? undefined,
		'preferredSupplier': json['preferredSupplier'] ?? undefined,
	};
}
export function UpdateInventoryRequestToJSON(value?: UpdateInventoryRequest | null): any {
	if (value == null) return value;
	return {
		'defaultTitle': value.defaultTitle,
		'originalPrice': value.originalPrice,
		'brand': value.brand,
		'size': value.size,
		'material': value.material,
		'style': value.style,
		'pattern': value.pattern,
		'department': value.department,
		'gender': value.gender,
		'itemType': value.itemType,
		'sizeSystem': value.sizeSystem,
		'condition': value.condition,
		'color': value.color,
		'category': CreateInventoryRequestCategoryToJSON(value.category),
		'tags': value.tags,
		'labels': value.labels,
		'sku': value.sku,
		'quantity': value.quantity,
		'images': value.images,
		'videoUrl': value.videoUrl,
		'notes': value.notes,
		'warehouseLocation': value.warehouseLocation,
		'storageBin': value.storageBin,
		'storageNote': value.storageNote,
		'weightLb': value.weightLb,
		'weightOz': value.weightOz,
		'dimensionLIn': value.dimensionLIn,
		'dimensionWIn': value.dimensionWIn,
		'dimensionHIn': value.dimensionHIn,
		'costBasisCents': value.costBasisCents,
		'supplier': CreateInventoryRequestSupplierToJSON(value.supplier),
		'reorderPoint': value.reorderPoint,
		'parLevel': value.parLevel,
		'preferredSupplier': value.preferredSupplier,
	};
}
