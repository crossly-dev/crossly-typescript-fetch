import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchItemResponseGrading,
  CreateBulkBatchItemResponseGradingFromJSON,
  CreateBulkBatchItemResponseGradingFromJSONTyped,
  CreateBulkBatchItemResponseGradingToJSON,
} from '../bulk/CreateBulkBatchItemResponseGrading.ts';
import {
  ListInventoryItemSupplier,
  ListInventoryItemSupplierFromJSON,
  ListInventoryItemSupplierFromJSONTyped,
  ListInventoryItemSupplierToJSON,
} from './ListInventoryItemSupplier.ts';
import {
  MainSub,
  MainSubFromJSON,
  MainSubFromJSONTyped,
  MainSubToJSON,
} from '../common/MainSub.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'source': json['source'],
    'images': json['images'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': json['quantity'],
    'quantityAvailable': json['quantityAvailable'],
    'quantityReserved': json['quantityReserved'],
    'wholesaleReserve': json['wholesaleReserve'],
    'quantitySold': json['quantitySold'],
    'originalPrice': !exists(json, 'originalPrice') ? undefined : json['originalPrice'],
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
    'defaultTitle': json['defaultTitle'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'provenanceReceiptId': !exists(json, 'provenanceReceiptId') ? undefined : json['provenanceReceiptId'],
    'tags': json['tags'],
    'labels': json['labels'],
    'customLabel': !exists(json, 'customLabel') ? undefined : json['customLabel'],
    'warehouseLocation': !exists(json, 'warehouseLocation') ? undefined : json['warehouseLocation'],
    'storageBin': !exists(json, 'storageBin') ? undefined : json['storageBin'],
    'storageNote': !exists(json, 'storageNote') ? undefined : json['storageNote'],
    'locationId': !exists(json, 'locationId') ? undefined : json['locationId'],
    'marketSkuId': !exists(json, 'marketSkuId') ? undefined : json['marketSkuId'],
    'marketVariantId': !exists(json, 'marketVariantId') ? undefined : json['marketVariantId'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'vaultSellFrom': !exists(json, 'vaultSellFrom') ? undefined : json['vaultSellFrom'],
    'grading': !exists(json, 'grading') ? undefined : CreateBulkBatchItemResponseGradingFromJSON(json['grading']),
    'firstListedAt': !exists(json, 'firstListedAt') ? undefined : (json['firstListedAt'] === null ? null : new Date(json['firstListedAt'])),
    'includeTaxInLanded': json['includeTaxInLanded'],
    'costBasisCents': !exists(json, 'costBasisCents') ? undefined : json['costBasisCents'],
    'supplier': !exists(json, 'supplier') ? undefined : ListInventoryItemSupplierFromJSON(json['supplier']),
    'priceFloorCents': !exists(json, 'priceFloorCents') ? undefined : json['priceFloorCents'],
    'floorIsNet': json['floorIsNet'],
    'reorderPoint': !exists(json, 'reorderPoint') ? undefined : json['reorderPoint'],
    'parLevel': !exists(json, 'parLevel') ? undefined : json['parLevel'],
    'preferredSupplier': !exists(json, 'preferredSupplier') ? undefined : json['preferredSupplier'],
    'reorderAlertedAt': !exists(json, 'reorderAlertedAt') ? undefined : (json['reorderAlertedAt'] === null ? null : new Date(json['reorderAlertedAt'])),
    'isKit': json['isKit'],
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : (json['acquiredAt'] === null ? null : new Date(json['acquiredAt'])),
    'acquiredSource': !exists(json, 'acquiredSource') ? undefined : json['acquiredSource'],
    'weightLb': !exists(json, 'weightLb') ? undefined : json['weightLb'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionLIn': !exists(json, 'dimensionLIn') ? undefined : json['dimensionLIn'],
    'dimensionWIn': !exists(json, 'dimensionWIn') ? undefined : json['dimensionWIn'],
    'dimensionHIn': !exists(json, 'dimensionHIn') ? undefined : json['dimensionHIn'],
    'parcelSource': !exists(json, 'parcelSource') ? undefined : json['parcelSource'],
    'allowanceAppId': !exists(json, 'allowanceAppId') ? undefined : json['allowanceAppId'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'consignorId': !exists(json, 'consignorId') ? undefined : json['consignorId'],
    'category': !exists(json, 'category') ? undefined : MainSubFromJSON(json['category']),
  };
}

export function ListInventoryItemToJSON(value?: ListInventoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

