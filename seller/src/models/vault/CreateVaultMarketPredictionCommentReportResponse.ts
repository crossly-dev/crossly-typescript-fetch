import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionCommentReportResponse {
  ok: boolean;
  reported: boolean;
}

export function CreateVaultMarketPredictionCommentReportResponseFromJSON(json: any): CreateVaultMarketPredictionCommentReportResponse {
  return CreateVaultMarketPredictionCommentReportResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionCommentReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCommentReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'reported': json['reported'],
  };
}

export function CreateVaultMarketPredictionCommentReportResponseToJSON(value?: CreateVaultMarketPredictionCommentReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'reported': value.reported,
  };
}

