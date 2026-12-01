import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketOptionStrategyPreviewResponseMargin {
  strategyCents: number;
  legsAloneCents: number;
  savedCents: number;
  label: string;
}

export function CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponseMargin {
  return CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponseMargin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'strategyCents': json['strategyCents'],
    'legsAloneCents': json['legsAloneCents'],
    'savedCents': json['savedCents'],
    'label': json['label'],
  };
}

export function CreateVaultMarketOptionStrategyPreviewResponseMarginToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponseMargin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'strategyCents': value.strategyCents,
    'legsAloneCents': value.legsAloneCents,
    'savedCents': value.savedCents,
    'label': value.label,
  };
}

