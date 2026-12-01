import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorItemModelsItemReport,
  ListCreatorItemModelsItemReportFromJSON,
  ListCreatorItemModelsItemReportFromJSONTyped,
  ListCreatorItemModelsItemReportToJSON,
} from '../creator/ListCreatorItemModelsItemReport.ts';

export interface CreateWorldExperienceAssetMeshCheckResponseData {
  report: ListCreatorItemModelsItemReport;
  ok: boolean;
  errors: Array<string>;
  fixes: Array<string>;
  makesLod: boolean;
  meshSize?: Array<number> | null;
  hullPoints: number;
}

export function CreateWorldExperienceAssetMeshCheckResponseDataFromJSON(json: any): CreateWorldExperienceAssetMeshCheckResponseData {
  return CreateWorldExperienceAssetMeshCheckResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshCheckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'report': ListCreatorItemModelsItemReportFromJSON(json['report']),
    'ok': json['ok'],
    'errors': json['errors'],
    'fixes': json['fixes'],
    'makesLod': json['makesLod'],
    'meshSize': !exists(json, 'meshSize') ? undefined : json['meshSize'],
    'hullPoints': json['hullPoints'],
  };
}

export function CreateWorldExperienceAssetMeshCheckResponseDataToJSON(value?: CreateWorldExperienceAssetMeshCheckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'report': ListCreatorItemModelsItemReportToJSON(value.report),
    'ok': value.ok,
    'errors': value.errors,
    'fixes': value.fixes,
    'makesLod': value.makesLod,
    'meshSize': value.meshSize,
    'hullPoints': value.hullPoints,
  };
}

