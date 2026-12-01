import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradeToVaultCandidateResponseInventory {
  id: string;
  title?: string | null;
  imageUrl?: string | null;
  variantId: string;
}

export function GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSON(json: any): GetVaultMarketGradeToVaultCandidateResponseInventory {
  return GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSONTyped(json, false);
}

export function GetVaultMarketGradeToVaultCandidateResponseInventoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradeToVaultCandidateResponseInventory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantId': json['variantId'],
  };
}

export function GetVaultMarketGradeToVaultCandidateResponseInventoryToJSON(value?: GetVaultMarketGradeToVaultCandidateResponseInventory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'variantId': value.variantId,
  };
}

