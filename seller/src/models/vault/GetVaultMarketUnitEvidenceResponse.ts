import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketUnitEvidenceResponseGrades,
  GetVaultMarketUnitEvidenceResponseGradesFromJSON,
  GetVaultMarketUnitEvidenceResponseGradesFromJSONTyped,
  GetVaultMarketUnitEvidenceResponseGradesToJSON,
} from './GetVaultMarketUnitEvidenceResponseGrades.ts';
import {
  GetVaultMarketUnitEvidenceResponseModel,
  GetVaultMarketUnitEvidenceResponseModelFromJSON,
  GetVaultMarketUnitEvidenceResponseModelFromJSONTyped,
  GetVaultMarketUnitEvidenceResponseModelToJSON,
} from './GetVaultMarketUnitEvidenceResponseModel.ts';
import {
  GetVaultMarketUnitEvidenceResponseScans,
  GetVaultMarketUnitEvidenceResponseScansFromJSON,
  GetVaultMarketUnitEvidenceResponseScansFromJSONTyped,
  GetVaultMarketUnitEvidenceResponseScansToJSON,
} from './GetVaultMarketUnitEvidenceResponseScans.ts';
import {
  GetVaultMarketUnitEvidenceResponseSummary,
  GetVaultMarketUnitEvidenceResponseSummaryFromJSON,
  GetVaultMarketUnitEvidenceResponseSummaryFromJSONTyped,
  GetVaultMarketUnitEvidenceResponseSummaryToJSON,
} from './GetVaultMarketUnitEvidenceResponseSummary.ts';

export interface GetVaultMarketUnitEvidenceResponse {
  vaultItemId: string;
  scans: Array<GetVaultMarketUnitEvidenceResponseScans>;
  grades: Array<GetVaultMarketUnitEvidenceResponseGrades>;
  model?: GetVaultMarketUnitEvidenceResponseModel | null;
  summary: GetVaultMarketUnitEvidenceResponseSummary;
}

export function GetVaultMarketUnitEvidenceResponseFromJSON(json: any): GetVaultMarketUnitEvidenceResponse {
  return GetVaultMarketUnitEvidenceResponseFromJSONTyped(json, false);
}

export function GetVaultMarketUnitEvidenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'scans': ((json['scans'] as Array<any>).map(GetVaultMarketUnitEvidenceResponseScansFromJSON)),
    'grades': ((json['grades'] as Array<any>).map(GetVaultMarketUnitEvidenceResponseGradesFromJSON)),
    'model': !exists(json, 'model') ? undefined : GetVaultMarketUnitEvidenceResponseModelFromJSON(json['model']),
    'summary': GetVaultMarketUnitEvidenceResponseSummaryFromJSON(json['summary']),
  };
}

export function GetVaultMarketUnitEvidenceResponseToJSON(value?: GetVaultMarketUnitEvidenceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'scans': ((value.scans as Array<any>).map(GetVaultMarketUnitEvidenceResponseScansToJSON)),
    'grades': ((value.grades as Array<any>).map(GetVaultMarketUnitEvidenceResponseGradesToJSON)),
    'model': GetVaultMarketUnitEvidenceResponseModelToJSON(value.model),
    'summary': GetVaultMarketUnitEvidenceResponseSummaryToJSON(value.summary),
  };
}

