import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmSupplyEpochsItem {
  epochIndex: number;
  startsAt: string;
  endsAt: string;
  demanded: string;
  emitted: string;
  ceiling: string;
  trailingBurn: string;
  /**
   * True when the backstop actually bound. Should be rare.
   */
  ceilingBound: boolean;
}

export function ListCosmSupplyEpochsItemFromJSON(json: any): ListCosmSupplyEpochsItem {
  return ListCosmSupplyEpochsItemFromJSONTyped(json, false);
}

export function ListCosmSupplyEpochsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmSupplyEpochsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'epochIndex': json['epochIndex'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'demanded': json['demanded'],
    'emitted': json['emitted'],
    'ceiling': json['ceiling'],
    'trailingBurn': json['trailingBurn'],
    'ceilingBound': json['ceilingBound'],
  };
}

export function ListCosmSupplyEpochsItemToJSON(value?: ListCosmSupplyEpochsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'epochIndex': value.epochIndex,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'demanded': value.demanded,
    'emitted': value.emitted,
    'ceiling': value.ceiling,
    'trailingBurn': value.trailingBurn,
    'ceilingBound': value.ceilingBound,
  };
}

