import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarLoadoutResponseDataWornCosmetic {
  ownershipId: string;
  cosmeticId: string;
  sku: string;
  name: string;
  tier: string;
  previewImageUrl?: string | null;
  /**
   * Generative profile in `scripts/models/`, plus its parameters.
   */
  meshProfile?: string | null;
  /**
   * "#7 of 100" — part of the product, not bookkeeping.
   */
  editionNumber?: number | null;
  /**
   * Who designed it, for user-generated wearables. Null first-party.
   */
  creatorSubjectId?: string | null;
}

export function GetWorldAvatarLoadoutResponseDataWornCosmeticFromJSON(json: any): GetWorldAvatarLoadoutResponseDataWornCosmetic {
  return GetWorldAvatarLoadoutResponseDataWornCosmeticFromJSONTyped(json, false);
}

export function GetWorldAvatarLoadoutResponseDataWornCosmeticFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataWornCosmetic {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
    'sku': json['sku'],
    'name': json['name'],
    'tier': json['tier'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'meshProfile': !exists(json, 'meshProfile') ? undefined : json['meshProfile'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'creatorSubjectId': !exists(json, 'creatorSubjectId') ? undefined : json['creatorSubjectId'],
  };
}

export function GetWorldAvatarLoadoutResponseDataWornCosmeticToJSON(value?: GetWorldAvatarLoadoutResponseDataWornCosmetic | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'cosmeticId': value.cosmeticId,
    'sku': value.sku,
    'name': value.name,
    'tier': value.tier,
    'previewImageUrl': value.previewImageUrl,
    'meshProfile': value.meshProfile,
    'editionNumber': value.editionNumber,
    'creatorSubjectId': value.creatorSubjectId,
  };
}

