import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionPaperResetResponse {
  playMoney: boolean;
  cashCents: number;
  label: string;
}

export function CreateVaultMarketPredictionPaperResetResponseFromJSON(json: any): CreateVaultMarketPredictionPaperResetResponse {
  return CreateVaultMarketPredictionPaperResetResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionPaperResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionPaperResetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'cashCents': json['cashCents'],
    'label': json['label'],
  };
}

export function CreateVaultMarketPredictionPaperResetResponseToJSON(value?: CreateVaultMarketPredictionPaperResetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'playMoney': value.playMoney,
    'cashCents': value.cashCents,
    'label': value.label,
  };
}

