import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPaperResponsePositions {
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  bookKey: string;
  units: number;
  reservedUnits: number;
  avgCostCents?: number | null;
  costCents: number;
  markCents?: number | null;
  priced: boolean;
  valueCents: number;
  unrealizedCents: number;
  realizedCents: number;
}

export function GetVaultMarketPaperResponsePositionsFromJSON(json: any): GetVaultMarketPaperResponsePositions {
  return GetVaultMarketPaperResponsePositionsFromJSONTyped(json, false);
}

export function GetVaultMarketPaperResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponsePositions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': json['bookKey'],
    'units': json['units'],
    'reservedUnits': json['reservedUnits'],
    'avgCostCents': !exists(json, 'avgCostCents') ? undefined : json['avgCostCents'],
    'costCents': json['costCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'priced': json['priced'],
    'valueCents': json['valueCents'],
    'unrealizedCents': json['unrealizedCents'],
    'realizedCents': json['realizedCents'],
  };
}

export function GetVaultMarketPaperResponsePositionsToJSON(value?: GetVaultMarketPaperResponsePositions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
    'units': value.units,
    'reservedUnits': value.reservedUnits,
    'avgCostCents': value.avgCostCents,
    'costCents': value.costCents,
    'markCents': value.markCents,
    'priced': value.priced,
    'valueCents': value.valueCents,
    'unrealizedCents': value.unrealizedCents,
    'realizedCents': value.realizedCents,
  };
}

