import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItemReportSummary,
  ListCreatorItemModelsItemReportSummaryFromJSON,
  ListCreatorItemModelsItemReportSummaryFromJSONTyped,
  ListCreatorItemModelsItemReportSummaryToJSON,
} from '../creator/ListCreatorItemModelsItemReportSummary.ts';

export interface CreateWorldExperienceAssetMeshResponseDataAssetReport {
  use: CreateWorldExperienceAssetMeshResponseDataAssetReportUseEnum;
  summary: ListCreatorItemModelsItemReportSummary;
  /**
   * Per-mesh triangles, heaviest first (top 10).
   */
  meshes: Array<{ [key: string]: any; }>;
  joints: number;
  lines: Array<{ [key: string]: any; }>;
  /**
   * Hard problems that are not a number against a limit (external URIs, rig).
   */
  problems: Array<string>;
  suggestions: Array<{ [key: string]: any; }>;
  /**
   * Fits phone AND desktop and has no problems: can be submitted.
   */
  ok: boolean;
  fitsPhone: boolean;
  fitsDesktop: boolean;
}

export enum CreateWorldExperienceAssetMeshResponseDataAssetReportUseEnum {
  Wearable = 'wearable',
  Prop = 'prop'
}

export function CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSON(json: any): CreateWorldExperienceAssetMeshResponseDataAssetReport {
  return CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponseDataAssetReport {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'use': json['use'],
    'summary': ListCreatorItemModelsItemReportSummaryFromJSON(json['summary']),
    'meshes': json['meshes'],
    'joints': json['joints'],
    'lines': json['lines'],
    'problems': json['problems'],
    'suggestions': json['suggestions'],
    'ok': json['ok'],
    'fitsPhone': json['fitsPhone'],
    'fitsDesktop': json['fitsDesktop'],
  };
}

export function CreateWorldExperienceAssetMeshResponseDataAssetReportToJSON(value?: CreateWorldExperienceAssetMeshResponseDataAssetReport | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'use': value.use,
    'summary': ListCreatorItemModelsItemReportSummaryToJSON(value.summary),
    'meshes': value.meshes,
    'joints': value.joints,
    'lines': value.lines,
    'problems': value.problems,
    'suggestions': value.suggestions,
    'ok': value.ok,
    'fitsPhone': value.fitsPhone,
    'fitsDesktop': value.fitsDesktop,
  };
}

