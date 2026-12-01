import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionAlertResponse {
  id: string;
  marketId: string;
  levelPercent: number;
  direction: CreateVaultMarketPredictionAlertResponseDirectionEnum;
  firedAt: any | null;
}

export enum CreateVaultMarketPredictionAlertResponseDirectionEnum {
  Above = 'above',
  Below = 'below'
}

export function CreateVaultMarketPredictionAlertResponseFromJSON(json: any): CreateVaultMarketPredictionAlertResponse {
  return CreateVaultMarketPredictionAlertResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionAlertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionAlertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': json['marketId'],
    'levelPercent': json['levelPercent'],
    'direction': json['direction'],
    'firedAt': json['firedAt'],
  };
}

export function CreateVaultMarketPredictionAlertResponseToJSON(value?: CreateVaultMarketPredictionAlertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'marketId': value.marketId,
    'levelPercent': value.levelPercent,
    'direction': value.direction,
    'firedAt': value.firedAt,
  };
}

