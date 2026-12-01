import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceAssetMeshResponseDataAssetReport,
  CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSON,
  CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSONTyped,
  CreateWorldExperienceAssetMeshResponseDataAssetReportToJSON,
} from './CreateWorldExperienceAssetMeshResponseDataAssetReport.ts';

export interface CreateWorldExperienceAssetMeshResponseDataAsset {
  id: string;
  name: string;
  sha256: string;
  meshPath: string;
  lodPath?: string | null;
  /**
   * A URL the caller can load now: the plain path once reviewed, else a short-lived signed one.
   */
  previewUrl: string;
  lodPreviewUrl?: string | null;
  bytes: number;
  triangles: number;
  lodTriangles?: number | null;
  meshSize: Array<number>;
  hullPoints: number;
  /**
   * pending = only you and your team see it until a reviewed publish uses it.
   */
  moderation: CreateWorldExperienceAssetMeshResponseDataAssetModerationEnum;
  report: CreateWorldExperienceAssetMeshResponseDataAssetReport;
  createdAt: string;
}

export enum CreateWorldExperienceAssetMeshResponseDataAssetModerationEnum {
  Pending = 'pending',
  Approved = 'approved'
}

export function CreateWorldExperienceAssetMeshResponseDataAssetFromJSON(json: any): CreateWorldExperienceAssetMeshResponseDataAsset {
  return CreateWorldExperienceAssetMeshResponseDataAssetFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshResponseDataAssetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponseDataAsset {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'sha256': json['sha256'],
    'meshPath': json['meshPath'],
    'lodPath': !exists(json, 'lodPath') ? undefined : json['lodPath'],
    'previewUrl': json['previewUrl'],
    'lodPreviewUrl': !exists(json, 'lodPreviewUrl') ? undefined : json['lodPreviewUrl'],
    'bytes': json['bytes'],
    'triangles': json['triangles'],
    'lodTriangles': !exists(json, 'lodTriangles') ? undefined : json['lodTriangles'],
    'meshSize': json['meshSize'],
    'hullPoints': json['hullPoints'],
    'moderation': json['moderation'],
    'report': CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSON(json['report']),
    'createdAt': json['createdAt'],
  };
}

export function CreateWorldExperienceAssetMeshResponseDataAssetToJSON(value?: CreateWorldExperienceAssetMeshResponseDataAsset | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'sha256': value.sha256,
    'meshPath': value.meshPath,
    'lodPath': value.lodPath,
    'previewUrl': value.previewUrl,
    'lodPreviewUrl': value.lodPreviewUrl,
    'bytes': value.bytes,
    'triangles': value.triangles,
    'lodTriangles': value.lodTriangles,
    'meshSize': value.meshSize,
    'hullPoints': value.hullPoints,
    'moderation': value.moderation,
    'report': CreateWorldExperienceAssetMeshResponseDataAssetReportToJSON(value.report),
    'createdAt': value.createdAt,
  };
}

