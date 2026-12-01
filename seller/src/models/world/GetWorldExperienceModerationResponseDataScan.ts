import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationResponseDataScanAssetFindings,
  GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSON,
  GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSONTyped,
  GetWorldExperienceModerationResponseDataScanAssetFindingsToJSON,
} from './GetWorldExperienceModerationResponseDataScanAssetFindings.ts';
import {
  GetWorldExperienceModerationResponseDataScanFindings,
  GetWorldExperienceModerationResponseDataScanFindingsFromJSON,
  GetWorldExperienceModerationResponseDataScanFindingsFromJSONTyped,
  GetWorldExperienceModerationResponseDataScanFindingsToJSON,
} from './GetWorldExperienceModerationResponseDataScanFindings.ts';

export interface GetWorldExperienceModerationResponseDataScan {
  verdict: GetWorldExperienceModerationResponseDataScanVerdictEnum;
  findings: Array<GetWorldExperienceModerationResponseDataScanFindings>;
  assetFindings: Array<GetWorldExperienceModerationResponseDataScanAssetFindings>;
}

export enum GetWorldExperienceModerationResponseDataScanVerdictEnum {
  Rejected = 'rejected',
  Flagged = 'flagged',
  Clean = 'clean'
}

export function GetWorldExperienceModerationResponseDataScanFromJSON(json: any): GetWorldExperienceModerationResponseDataScan {
  return GetWorldExperienceModerationResponseDataScanFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataScanFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataScan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'findings': ((json['findings'] as Array<any>).map(GetWorldExperienceModerationResponseDataScanFindingsFromJSON)),
    'assetFindings': ((json['assetFindings'] as Array<any>).map(GetWorldExperienceModerationResponseDataScanAssetFindingsFromJSON)),
  };
}

export function GetWorldExperienceModerationResponseDataScanToJSON(value?: GetWorldExperienceModerationResponseDataScan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'findings': ((value.findings as Array<any>).map(GetWorldExperienceModerationResponseDataScanFindingsToJSON)),
    'assetFindings': ((value.assetFindings as Array<any>).map(GetWorldExperienceModerationResponseDataScanAssetFindingsToJSON)),
  };
}

