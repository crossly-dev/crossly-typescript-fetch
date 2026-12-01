import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryRequestCategory,
  CreateInventoryRequestCategoryFromJSON,
  CreateInventoryRequestCategoryFromJSONTyped,
  CreateInventoryRequestCategoryToJSON,
} from './CreateInventoryRequestCategory.ts';
import {
  CreateInventoryRequestSupplier,
  CreateInventoryRequestSupplierFromJSON,
  CreateInventoryRequestSupplierFromJSONTyped,
  CreateInventoryRequestSupplierToJSON,
} from './CreateInventoryRequestSupplier.ts';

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
  /**
   * Where it sits: a free-text location, and the bin / shelf (0242).
   */
  warehouseLocation?: string;
  storageBin?: string;
  storageNote?: string;
  weightLb?: number;
  weightOz?: number;
  dimensionLIn?: number;
  dimensionWIn?: number;
  dimensionHIn?: number;
  /**
   * What one unit costs you, in cents (the supplier's price): net profit's cost of goods.
   */
  costBasisCents?: number | null;
  supplier?: CreateInventoryRequestSupplier | null;
  /**
   * Reorder point ("Reorder at"): due a restock once available stock is at or below it; on.inventory.low_stock
   * fires once per crossing. Par level ("Restock to"): the suggested order is par minus available. null clears.
   */
  reorderPoint?: number | null;
  parLevel?: number | null;
  /**
   * Who the seller reorders from (free text; not `supplier`, the dropship source).
   */
  preferredSupplier?: string | null;
}

export function UpdateInventoryRequestFromJSON(json: any): UpdateInventoryRequest {
  return UpdateInventoryRequestFromJSONTyped(json, false);
}

export function UpdateInventoryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInventoryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaultTitle': !exists(json, 'defaultTitle') ? undefined : json['defaultTitle'],
    'originalPrice': !exists(json, 'originalPrice') ? undefined : json['originalPrice'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'category': !exists(json, 'category') ? undefined : CreateInventoryRequestCategoryFromJSON(json['category']),
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'labels': !exists(json, 'labels') ? undefined : json['labels'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'images': !exists(json, 'images') ? undefined : json['images'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'warehouseLocation': !exists(json, 'warehouseLocation') ? undefined : json['warehouseLocation'],
    'storageBin': !exists(json, 'storageBin') ? undefined : json['storageBin'],
    'storageNote': !exists(json, 'storageNote') ? undefined : json['storageNote'],
    'weightLb': !exists(json, 'weightLb') ? undefined : json['weightLb'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionLIn': !exists(json, 'dimensionLIn') ? undefined : json['dimensionLIn'],
    'dimensionWIn': !exists(json, 'dimensionWIn') ? undefined : json['dimensionWIn'],
    'dimensionHIn': !exists(json, 'dimensionHIn') ? undefined : json['dimensionHIn'],
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'supplier': !exists(json, 'supplier') ? undefined : CreateInventoryRequestSupplierFromJSON(json['supplier']),
    'reorderPoint': !exists(json, 'reorderPoint') ? undefined : json['reorderPoint'],
    'parLevel': !exists(json, 'parLevel') ? undefined : json['parLevel'],
    'preferredSupplier': !exists(json, 'preferredSupplier') ? undefined : json['preferredSupplier'],
  };
}

export function UpdateInventoryRequestToJSON(value?: UpdateInventoryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

