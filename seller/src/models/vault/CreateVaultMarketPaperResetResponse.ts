import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPaperResetResponse {
  playMoney: boolean;
  label: string;
  epoch: number;
  resets: number;
  cashCents: number;
  nextResetAt: string;
}

export function CreateVaultMarketPaperResetResponseFromJSON(json: any): CreateVaultMarketPaperResetResponse {
  return CreateVaultMarketPaperResetResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPaperResetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperResetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'label': json['label'],
    'epoch': json['epoch'],
    'resets': json['resets'],
    'cashCents': json['cashCents'],
    'nextResetAt': json['nextResetAt'],
  };
}

export function CreateVaultMarketPaperResetResponseToJSON(value?: CreateVaultMarketPaperResetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'playMoney': value.playMoney,
    'label': value.label,
    'epoch': value.epoch,
    'resets': value.resets,
    'cashCents': value.cashCents,
    'nextResetAt': value.nextResetAt,
  };
}

