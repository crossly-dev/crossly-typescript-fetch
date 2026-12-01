import { exists, mapValues } from '../../runtime.ts';
export interface ListRestockPromptsItem {
  id: string;
  listingId: string;
  inventoryItemId?: string | null;
  platforms: Array<string>;
  newQuantity: number;
  createdAt: Date;
  listingTitle?: string | null;
  listingImages?: Array<string> | null;
  listingPrice?: string | null;
}

export function ListRestockPromptsItemFromJSON(json: any): ListRestockPromptsItem {
  return ListRestockPromptsItemFromJSONTyped(json, false);
}

export function ListRestockPromptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRestockPromptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'platforms': json['platforms'],
    'newQuantity': json['newQuantity'],
    'createdAt': (new Date(json['createdAt'])),
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'listingImages': !exists(json, 'listingImages') ? undefined : json['listingImages'],
    'listingPrice': !exists(json, 'listingPrice') ? undefined : json['listingPrice'],
  };
}

export function ListRestockPromptsItemToJSON(value?: ListRestockPromptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
    'platforms': value.platforms,
    'newQuantity': value.newQuantity,
    'createdAt': (value.createdAt.toISOString()),
    'listingTitle': value.listingTitle,
    'listingImages': value.listingImages,
    'listingPrice': value.listingPrice,
  };
}

