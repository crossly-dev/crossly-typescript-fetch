import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldDecorInventoryItemCopies {
  ownershipId: string;
  editionNumber?: number | null;
}

export function ListWorldDecorInventoryItemCopiesFromJSON(json: any): ListWorldDecorInventoryItemCopies {
  return ListWorldDecorInventoryItemCopiesFromJSONTyped(json, false);
}

export function ListWorldDecorInventoryItemCopiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryItemCopies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
  };
}

export function ListWorldDecorInventoryItemCopiesToJSON(value?: ListWorldDecorInventoryItemCopies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'editionNumber': value.editionNumber,
  };
}

