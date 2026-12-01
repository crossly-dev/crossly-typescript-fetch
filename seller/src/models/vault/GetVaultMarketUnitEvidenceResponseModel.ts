import { exists, mapValues } from '../../runtime.ts';
/**
 * The best 3D view of the unit: a captured mesh first, then a texture.
 */
export interface GetVaultMarketUnitEvidenceResponseModel {
  kind: GetVaultMarketUnitEvidenceResponseModelKindEnum;
  url: string;
  longestEdgeMm?: number | null;
}

export enum GetVaultMarketUnitEvidenceResponseModelKindEnum {
  Textured = 'textured',
  CapturedMesh = 'captured_mesh'
}

export function GetVaultMarketUnitEvidenceResponseModelFromJSON(json: any): GetVaultMarketUnitEvidenceResponseModel {
  return GetVaultMarketUnitEvidenceResponseModelFromJSONTyped(json, false);
}

export function GetVaultMarketUnitEvidenceResponseModelFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponseModel {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'url': json['url'],
    'longestEdgeMm': !exists(json, 'longestEdgeMm') ? undefined : json['longestEdgeMm'],
  };
}

export function GetVaultMarketUnitEvidenceResponseModelToJSON(value?: GetVaultMarketUnitEvidenceResponseModel | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
    'longestEdgeMm': value.longestEdgeMm,
  };
}

