import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceModerationResponseDataScanAssetFindings {
  path: string;
  reason: string;
}

export function GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSON(json: any): GetWorldExperienceModerationResponseDataScanAssetFindings {
  return GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataScanAssetFindings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'reason': json['reason'],
  };
}

export function GetWorldExperienceModerationResponseDataScanAssetFindingsToJSON(value?: GetWorldExperienceModerationResponseDataScanAssetFindings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'reason': value.reason,
  };
}

